import test from "node:test";
import assert from "node:assert/strict";
import { formatMaterialNumber, formatIncreasingColumn, normalizePointCount, formattedTuple } from "../lib/material-models/number-format.js";
import * as steel from "../lib/steel-studio/model.js";
import * as cdp from "../lib/cdp-studio/model.js";
import * as composite from "../lib/composite-calculator/model.js";
import { buildMaterialData as steelLib } from "../lib/steel-studio/abaqus-library.js";
import { buildMaterialData as cdpLib } from "../lib/cdp-studio/abaqus-library.js";
import { buildMaterialData as compositeLib } from "../lib/composite-calculator/abaqus-library.js";

const strictlyIncreasing = values => values.every((x, i) => i === 0 || x > values[i - 1]);
function checkRows(rows, count) {
  assert.equal(rows.length, count);
  assert.equal(Number(rows[0][1]), 0);
  assert.ok(strictlyIncreasing(rows.map(row => Number(row[1]))));
  assert.ok(rows.flat().every(value => value !== "" && Number.isFinite(Number(value))));
}

test("Fixed precision with meaningful nonzero fallback, including negatives and tiny magnitudes", () => {
  assert.equal(formatMaterialNumber(378.456, 2), "378.46");
  assert.equal(formatMaterialNumber(0, 2), "0.00");
  assert.equal(formatMaterialNumber(0.000023456, 2), "0.000023");
  assert.equal(formatMaterialNumber(-0.000023456, 2), "-0.000023");
  assert.equal(formatMaterialNumber(0.000023456, 1), "0.00002");
  assert.notEqual(Number(formatMaterialNumber(1e-150, 2)), 0);
  const formatted = formatIncreasingColumn([0, .00002001, .00002002, .00003001], 2);
  assert.ok(strictlyIncreasing(formatted.map(Number)));
});

test("Default counts remain exactly the original counts; changes in precision never change the raw data", () => {
  const steelDefault = steel.generate(steel.defaults);
  const cdpDefault = cdp.generate(cdp.defaults);
  assert.equal(steelDefault.hardening.length, 25);
  assert.equal(cdpDefault.compression.length, 28);
  assert.equal(cdpDefault.tension.length, 22);
  for (const decimalPlaces of [0, 1, 2, 5, 12]) {
    assert.deepEqual(steel.generate({...steel.defaults, decimalPlaces}).hardening, steelDefault.hardening);
    const c = cdp.generate({...cdp.defaults, decimalPlaces});
    assert.deepEqual(c.compression, cdpDefault.compression);
    assert.deepEqual(c.tension, cdpDefault.tension);
  }
});

test("Steel generated plasticity count, bounds and matching .inp / .lib", () => {
  assert.equal(normalizePointCount(1, 25), 3);
  assert.equal(normalizePointCount(9999, 25), 1000);
  for (const count of [1, 3, 25, 150]) for (const decimalPlaces of [0, 1, 2, 5]) {
    const input = {...steel.defaults, plasticityPoints: count, decimalPlaces};
    const model = steel.generate(input);
    const rows = model.exportData.hardening;
    checkRows(rows, Math.max(3, count));
    assert.ok(Number(model.exportData.density) > 0);
    assert.ok(rows.every((row, i) => i === 0 || Number(row[0]) >= Number(rows[i-1][0])));
    assert.ok(model.text.includes(rows.map(r => r.join(", ")).join("\n")));
    assert.ok(steelLib(input, model).includes(formattedTuple(rows)));
  }
});

test("CDP independently controls compression and tension, with aligned damage coordinates and valid rounded tables", () => {
  for (const [compressionPoints, tensionPoints] of [[1,2],[3,7],[28,22],[75,150]]) {
    for (const decimalPlaces of [0,1,2,6]) {
      const input = {...cdp.defaults, compressionPoints, tensionPoints, decimalPlaces};
      const model = cdp.generate(input);
      assert.deepEqual(model.warnings, []);
      if (compressionPoints !== 28) assert.ok(model.compression.some(p => Math.abs(p.stress - input.fc) < 1e-8));
      assert.ok(Number(model.exportData.density) > 0);
      assert.ok(Number(model.exportData.flow[4]) > 0);
      for (const [rows,count] of [[model.exportData.compression,compressionPoints],[model.exportData.tension,tensionPoints]]) {
        checkRows(rows.stress, Math.max(3,count));
        checkRows(rows.damage, Math.max(3,count));
        assert.deepEqual(rows.stress.map(r=>r[1]), rows.damage.map(r=>r[1]));
        assert.ok(rows.valid);
        for (const table of [rows.stress,rows.damage]) {
          assert.ok(model.text.includes(table.map(r=>r.join(", ")).join("\n")));
          assert.ok(cdpLib(input,model).includes(formattedTuple(table)));
        }
      }
    }
  }
});

test("Composite retains manual plasticity rows, nonzero values and matching table exports", () => {
  const input = {...composite.defaults, plasticity: {rows: [
    {stress: 100, strain: 0}, {stress: 120, strain: .00002001}, {stress: 140, strain: .00002002}
  ]}};
  const model = composite.calculateComposite(input);
  const card = composite.abaqusText(input, model);
  const data = compositeLib(input, model);
  const plastic = card.split("*Plastic\n")[1].split("\n**")[0].trim().split("\n").map(r=>r.split(", "));
  checkRows(plastic, 3);
  assert.ok(data.includes(formattedTuple(plastic)));
  assert.ok(Number(card.split("*Density\n")[1].split("\n")[0]) > 0);
  assert.ok(Number(composite.formatMaterialNumber(.00002,2)) === .00002);
});
