## tokenizes: tokens

```
([0,1] ([1,2] ...[2,5] name[5,6] )[6,7] =>[7,9] {[9,10] }[10,11] )[11,12] ([12,13] )[13,14] ,[14,15] ([15,16] name[16,21] ([21,22] )[22,23] =>[23,25] {[25,26] }[26,27] )[27,28] ([28,29] )[29,30] ,[30,31] ([31,32] function[32,40] *[40,41] ([41,42] )[42,43] {[43,44] name[44,45] ([45,46] )[46,47] }[47,48] )[48,49] ([49,50] )[50,51] ,[51,52] ([52,53] name[53,58] function[59,67] ([67,68] )[68,69] {[69,70] }[70,71] )[71,72] ([72,73] )[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: ExpressionStatement[0,74]
    expression: SequenceExpression[0,74]
      expressions[0]: CallExpression[0,14]
        callee: ArrowFunctionExpression[1,11]
          params: RestElement[2,6]
            argument: Identifier[5,6] name="a"
          body: BlockStatement[9,11]
      expressions[1]: CallExpression[15,30]
        callee: ArrowFunctionExpression[16,27] async
          body: BlockStatement[25,27]
      expressions[2]: CallExpression[31,51]
        callee: FunctionExpression[32,48] generator
          body: BlockStatement[43,48]
            body: ExpressionStatement[44,47]
              expression: CallExpression[44,47]
                callee: Identifier[44,45] name="f"
      expressions[3]: CallExpression[52,74]
        callee: FunctionExpression[53,71] async
          body: BlockStatement[69,71]
```

## prints {"mode":"beautify"}: code

```
((...a) => {})(),
(async () => {})(),
function* () {
  f();
}(),
async function () {}();
```

## prints {"mode":"minify"}: code

```
((...a)=>{})(),(async()=>{})(),function*(){f()}(),async function(){}();
```

## prints {"mode":"copy"}: code

```
((...a)=>{})(),(async()=>{})(),(function*(){f()})(),(async function(){})()
```
