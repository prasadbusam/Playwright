import{test,expect}from '@playwright/test'
test('Test1@sanity',async({page})=>{
    console.log("This is test1")
})

test('Test2@sanity',async({page})=>{
    console.log("This is test2")
})

test('Test3@smoke@reg',async({page})=>{
    console.log("This is test3")
})

test('Test4@reg',async({page})=>{
    console.log("This is test4")
})

test('Test5@sanity',async({page})=>{
    console.log("This is test5")
})
