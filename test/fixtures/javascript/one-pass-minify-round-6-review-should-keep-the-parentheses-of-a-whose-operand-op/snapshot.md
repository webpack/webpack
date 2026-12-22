## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] name[3,4] ,[4,5] name[5,6] ,[6,7] name[7,8] )[8,9] =>[9,11] !/~[11,12] !/~[12,13] ([13,14] {[14,15] }[15,16] ==/!=/===/!==[16,19] name[19,20] ||[20,22] name[22,23] ==/!=/===/!==[23,26] name[26,27] )[27,28] ,[28,29] ([29,30] name[30,31] ,[31,32] name[32,33] )[33,34] =>[34,36] !/~[36,37] !/~[37,38] ([38,39] name[39,40] ==/!=/===/!==[40,43] name[43,44] ||[44,46] name[46,47] ==/!=/===/!==[47,50] num[50,51] )[51,52] ,[52,53] ([53,54] )[54,55] =>[55,57] [[57,58] {[58,59] name[59,64] :[64,65] num[65,66] }[66,67] ][67,68] [[68,69] num[69,70] ][70,71] .[71,72] name[72,79] )[79,80] ;[80,81] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body: ExpressionStatement[0,81]
    expression: CallExpression[0,80]
      callee: Identifier[0,1] name="h"
      arguments[0]: ArrowFunctionExpression[2,28] expression
        params[0]: Identifier[3,4] name="a"
        params[1]: Identifier[5,6] name="b"
        params[2]: Identifier[7,8] name="c"
        body: UnaryExpression[11,28] prefix operator="!"
          argument: UnaryExpression[12,28] prefix operator="!"
            argument: LogicalExpression[14,27] operator="||"
              left: BinaryExpression[14,20] operator="==="
                left: ObjectExpression[14,16]
                right: Identifier[19,20] name="a"
              right: BinaryExpression[22,27] operator="==="
                left: Identifier[22,23] name="b"
                right: Identifier[26,27] name="c"
      arguments[1]: ArrowFunctionExpression[29,52] expression
        params[0]: Identifier[30,31] name="a"
        params[1]: Identifier[32,33] name="b"
        body: UnaryExpression[36,52] prefix operator="!"
          argument: UnaryExpression[37,52] prefix operator="!"
            argument: LogicalExpression[39,51] operator="||"
              left: BinaryExpression[39,44] operator="==="
                left: Identifier[39,40] name="a"
                right: Identifier[43,44] name="b"
              right: BinaryExpression[46,51] operator="==="
                left: Identifier[46,47] name="b"
                right: Literal[50,51] value=1 raw="1"
      arguments[2]: ArrowFunctionExpression[53,79] expression
        body: MemberExpression[57,79]
          object: MemberExpression[57,71] computed
            object: ArrayExpression[57,68]
              elements: ObjectExpression[58,67]
                properties: Property[59,66] kind="init"
                  key: Identifier[59,64] name="value"
                  value: Literal[65,66] value=1 raw="1"
            property: Literal[69,70] value=0 raw="0"
          property: Identifier[72,79] name="missing"
```

## prints {"mode":"beautify"}: code

```
h(
  (a, b, c) => !!({} === a || b === c),
  (a, b) => !!(a === b || b === 1),
  () => [{ value: 1 }][0].missing
);
```

## prints {"mode":"minify"}: code

```
h((a,b,c)=>!!({}===a||b===c),(a,b)=>!!(a===b||b===1),()=>[{value:1}][0].missing);
```

## prints {"mode":"copy"}: code

```
h((a,b,c)=>!!({}===a||b===c),(a,b)=>!!(a===b||b===1),()=>[{value:1}][0].missing);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
h((a,b,c)=>!!({}===a||b===c),(a,b)=>a===b||b===1,()=>[{value:1}][0].missing);
```
