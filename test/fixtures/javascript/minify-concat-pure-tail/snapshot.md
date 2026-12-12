## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,14] )[14,15] {[16,17] return[18,24] [[25,26] ][26,27] .[27,28] name[28,34] ([34,35] name[35,38] ,[38,39] name[40,43] .[43,44] name[44,47] ([47,48] )[48,49] )[49,50] .[50,51] name[51,57] ([57,58] num[58,59] )[59,60] }[61,62] name[63,70] .[70,71] name[71,74] ([74,75] name[75,79] .[79,80] name[80,89] ([89,90] name[90,91] ([91,92] [[92,93] num[93,94] ,[94,95] num[96,97] ,[97,98] num[99,100] ][100,101] )[101,102] )[102,103] )[103,104] ;[104,105] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body[0]: FunctionDeclaration[0,62]
    id: Identifier[9,10] name="f"
    params: Identifier[11,14] name="arr"
    body: BlockStatement[16,62]
      body: ReturnStatement[18,60]
        argument: CallExpression[25,60]
          callee: MemberExpression[25,57]
            object: CallExpression[25,50]
              callee: MemberExpression[25,34]
                object: ArrayExpression[25,27]
                property: Identifier[28,34] name="concat"
              arguments[0]: Identifier[35,38] name="arr"
              arguments[1]: CallExpression[40,49]
                callee: MemberExpression[40,47]
                  object: Identifier[40,43] name="arr"
                  property: Identifier[44,47] name="pop"
            property: Identifier[51,57] name="concat"
          arguments: Literal[58,59] value=1 raw="1"
  body[1]: ExpressionStatement[63,105]
    expression: CallExpression[63,104]
      callee: MemberExpression[63,74]
        object: Identifier[63,70] name="console"
        property: Identifier[71,74] name="log"
      arguments: CallExpression[75,103]
        callee: MemberExpression[75,89]
          object: Identifier[75,79] name="JSON"
          property: Identifier[80,89] name="stringify"
        arguments: CallExpression[90,102]
          callee: Identifier[90,91] name="f"
          arguments: ArrayExpression[92,101]
            elements[0]: Literal[93,94] value=1 raw="1"
            elements[1]: Literal[96,97] value=2 raw="2"
            elements[2]: Literal[99,100] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function f(arr) {
  return [].concat(arr, arr.pop()).concat(1);
}
console.log(JSON.stringify(f([1, 2, 3])));
```

## prints {"mode":"minify"}: code

```
function f(arr){return[].concat(arr,arr.pop()).concat(1)}console.log(JSON.stringify(f([1,2,3])));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(arr){return[].concat(arr,arr.pop(),1)}console.log(JSON.stringify(f([1,2,3])));
```

## prints {"mode":"copy"}: code

```
function f(arr) { return [].concat(arr, arr.pop()).concat(1) }
console.log(JSON.stringify(f([1, 2, 3])));

```
