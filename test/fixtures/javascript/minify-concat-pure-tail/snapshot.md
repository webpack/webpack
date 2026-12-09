## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,14] )[14,15] {[16,17] return[18,24] [[25,26] ][26,27] .[27,28] name[28,34] ([34,35] name[35,38] ,[38,39] name[40,43] .[43,44] name[44,47] ([47,48] )[48,49] )[49,50] .[50,51] name[51,57] ([57,58] num[58,59] )[59,60] }[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,62]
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
```

## prints {"mode":"minify"}: code

```
function f(arr){return[].concat(arr,arr.pop()).concat(1)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(arr){return[].concat(arr,arr.pop(),1)}
```
