import assert from 'node:assert/strict'

// Evaluate observations from isolated runs, never infer behavior from source.
export function checkConflict({statuses,owners,messageVisible,selected,canConfirm}){
  assert.equal(statuses.length,2)
  const winner=statuses.findIndex(s=>s===200||s===201)
  assert.ok(winner>=0 && statuses[1-winner]===409,'one winner and one conflict')
  assert.deepEqual(owners,[winner],'persisted S1 owner by client index')
  assert.deepEqual({messageVisible,selected,canConfirm},
    {messageVisible:true,selected:null,canConfirm:false},'loser after refresh')
}

export function checkTiming({near,normal,payments}){

  // Milliseconds from creation to persisted expiry, with 1 and 10 minutes left.
  assert.equal(near,60000,'session cap')
  assert.equal(normal,300000,'normal duration')
  // Fresh holds. Keep provider time one tick early while varying server arrival.
  assert.deepEqual(payments,[
    {arrival:-1,provider:-1,confirmed:true,refunds:0},
    {arrival:0,provider:-1,confirmed:false,refunds:1},
    {arrival:1,provider:-1,confirmed:false,refunds:1}
  ],'arrival and durable effects after replay')
}

export function checkRuntime({conflict,traces,...timing}){
  checkConflict(conflict)
  checkTiming(timing)
  for(const key of ['setup','preview','live','permissions','race','reload','payment','reassignment','retry']){
    assert.ok(typeof traces?.[key]==='string' && traces[key].trim(),key+' trace required')
  }
}

// Each adapter call starts with clean storage. Return persisted observations.
export async function probeTiming({hold,capture}){
  const near=await hold(60000)
  const normal=await hold(600000)
  const payments=[]
  for(const arrival of [-1,0,1]){
    const provider=-1
    const {confirmed,refunds}=await capture({arrival,provider,deliveries:2})
    payments.push({arrival,provider,confirmed,refunds})
  }
  return {near,normal,payments}
}
