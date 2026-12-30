## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] ([19,20] ([20,21] )[21,22] =>[23,25] ([26,27] {[27,28] name[29,30] :[30,31] num[32,33] }[34,35] )[35,36] )[36,37] ([37,38] )[38,39] ;[39,40] return[41,47] [[48,49] ([49,50] ([50,51] name[51,52] ,[52,53] name[54,55] )[55,56] =>[57,59] name[60,61] +/-[62,63] name[64,65] )[65,66] ([66,67] name[67,68] ,[68,69] name[70,71] )[71,72] ,[72,73] ([74,75] ([75,76] name[76,77] )[77,78] =>[79,81] ([82,83] name[83,84] ,[84,85] num[86,87] )[87,88] )[88,89] ([89,90] name[90,91] )[91,92] ][92,93] }[94,95] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body: FunctionDeclaration[0,95]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="s"
    params[1]: Identifier[14,15] name="e"
    body: BlockStatement[17,95]
      body[0]: ExpressionStatement[19,40]
        expression: CallExpression[19,39]
          callee: ArrowFunctionExpression[20,36] expression
            body: ObjectExpression[27,35]
              properties: Property[29,33] kind="init"
                key: Identifier[29,30] name="a"
                value: Literal[32,33] value=1 raw="1"
      body[1]: ReturnStatement[41,93]
        argument: ArrayExpression[48,93]
          elements[0]: CallExpression[49,72]
            callee: ArrowFunctionExpression[50,65] expression
              params[0]: Identifier[51,52] name="x"
              params[1]: Identifier[54,55] name="y"
              body: BinaryExpression[60,65] operator="+"
                left: Identifier[60,61] name="x"
                right: Identifier[64,65] name="y"
            arguments[0]: Identifier[67,68] name="s"
            arguments[1]: Identifier[70,71] name="e"
          elements[1]: CallExpression[74,92]
            callee: ArrowFunctionExpression[75,88] expression
              params: Identifier[76,77] name="x"
              body: SequenceExpression[83,87]
                expressions[0]: Identifier[83,84] name="x"
                expressions[1]: Literal[86,87] value=1 raw="1"
            arguments: Identifier[90,91] name="s"
```

## prints {"mode":"beautify"}: code

```
function f(s, e) {
  (() => ({ a: 1 }))();
  return [((x, y) => x + y)(s, e), ((x) => (x, 1))(s)];
}
```

## prints {"mode":"minify"}: code

```
function f(s,e){(()=>({a:1}))();return[((x,y)=>x+y)(s,e),(x=>(x,1))(s)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(x,e){return[x+e,1]}
```

## prints {"mode":"copy"}: code

```
function f(s, e) { (() => ({ a: 1 }))(); return [((x, y) => x + y)(s, e), ((x) => (x, 1))(s)] }
```
