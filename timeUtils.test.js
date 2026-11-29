const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getTimePeriod, getSeason } = require('./timeUtils');
for (const [hour, expected] of [[0,'Night'],[5,'Night'],[6,'Morning'],[11,'Morning'],[12,'Afternoon'],[16,'Afternoon'],[17,'Evening'],[19,'Evening'],[20,'Night'],[23,'Night']]) {
  test(`Hour ${hour}: ${expected}`, () => assert.equal(getTimePeriod(hour), expected));
}
for (const [i, expected] of ['Winter','Winter','Spring','Spring','Spring','Summer','Summer','Summer','Autumn','Autumn','Autumn','Winter'].entries()) {
  test(`Month ${i+1}: ${expected}`, () => assert.equal(getSeason(i+1), expected));
}
