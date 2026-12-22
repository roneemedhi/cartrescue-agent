import assert from'node:assert';import{cartAction,enquiryCheck}from'../src/logic.js';
assert.match(cartAction({value:100,cod:true,confirmed:false}).action,/Confirm COD/);assert.match(cartAction({value:2500,cod:false}).action,/delivery clarity/);assert.match(cartAction({value:500,cod:true,confirmed:true}).action,/Remind/);assert.equal(cartAction({value:0}).action,'No action');
assert.equal(enquiryCheck({name:'A',email:'a@b.co',message:'hi'}),true);assert.equal(enquiryCheck({name:'A',email:'nope',message:'hi'}),false);
console.log('cartrescue tests pass');
