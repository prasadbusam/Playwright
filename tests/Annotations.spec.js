import{test,expect} from '@playwright/test'
// test.only('Test1',async({page})=>{
//     console.log("This is test1")
// })

// test.skip('Test2',async({page})=>{
//     console.log("This is test2")
// })

// test('Test3',async({page, browserName})=>{
//     console.log("This is test3")
//     if(browserName=='chromium'){
//         test.skip()
//     }
// })

// test('Test4',async({page})=>{
//     test.fixme()
//     console.log("This is test4")
// })

test('Test5',async({page})=>{
    test.fail()
    console.log("This is test5")
    expect(1).toBe(2)
})

test('Test6',async({page, browserName})=>{
    console.log("This is test6")
    if(browserName=='chromium'){
        test.fail()
    }
})