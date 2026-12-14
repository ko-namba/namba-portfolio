import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { dayChoices, dishById, offerIdsAvoidingTaken, scaleQuantity } from '../src/data/yoruGohan.ts'

describe('scaleQuantity', () => {
  it('人数に合わせて量を変える', () => {
    assert.equal(scaleQuantity(2, 4), 4)
    assert.equal(scaleQuantity(2, 2), 2)
  })

  it('1人分でも、元の量が正なら1未満にしない', () => {
    assert.equal(scaleQuantity(1, 1), 1)
  })

  it('一覧に無い人数は2人分のままにする', () => {
    assert.equal(scaleQuantity(3, 99), 3)
  })
})

describe('offerIdsAvoidingTaken', () => {
  it('ほかの曜日で選んだ料理は候補から外す', () => {
    const ids = offerIdsAvoidingTaken('mon', 'main', null, [], ['chicken-salt'], false, null)
    assert.equal(ids.includes('chicken-salt'), false)
    assert.equal(ids.length, dayChoices.mon.main.length)
    assert.equal(
      ids.every((id) => dishById(id).course === 'main'),
      true,
    )
  })

  it('いま選んでいる料理は、ほかの曜日と重なっても残す', () => {
    const ids = offerIdsAvoidingTaken('mon', 'main', 'chicken-salt', [], ['chicken-salt'], false, null)
    assert.equal(ids[0], 'chicken-salt')
  })

  it('気分に合わない料理は出さない', () => {
    const ids = offerIdsAvoidingTaken('mon', 'main', null, [], [], false, 'light')
    assert.equal(ids.includes('ginger-pork'), false)
    assert.equal(ids.includes('chicken-salt'), true)
  })
})
