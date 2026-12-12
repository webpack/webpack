## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] ([3,4] ([4,5] )[5,6] =>[6,8] {[8,9] }[9,10] )[10,11] ([11,12] )[12,13] ,[13,14] function[14,22] ([22,23] )[23,24] {[24,25] }[25,26] ([26,27] )[27,28] ,[28,29] function[29,37] ([37,38] ...[38,41] name[41,42] )[42,43] {[43,44] }[44,45] ([45,46] )[46,47] ,[47,48] {[48,49] name[49,50] ,[50,51] ...[51,54] ([54,55] ([55,56] )[56,57] =>[57,59] {[59,60] }[60,61] )[61,62] ([62,63] )[63,64] ,[64,65] name[65,66] }[66,67] ,[67,68] ([68,69] ([69,70] name[70,71] =[71,72] {[72,73] }[73,74] )[74,75] =>[75,77] {[77,78] }[78,79] )[79,80] ([80,81] )[81,82] ,[82,83] ([83,84] ([84,85] {[85,86] name[86,87] }[87,88] )[88,89] =>[89,91] {[91,92] }[92,93] )[93,94] ([94,95] )[95,96] ,[96,97] ([97,98] name[98,103] ([103,104] )[104,105] =>[105,107] {[107,108] }[108,109] )[109,110] ([110,111] )[111,112] ,[112,113] ([113,114] ([114,115] )[115,116] =>[116,118] {[118,119] }[119,120] )[120,121] ([121,122] num[122,123] )[123,124] ,[124,125] [[125,126] ...[126,129] ([129,130] ([130,131] )[131,132] =>[132,134] {[134,135] }[135,136] )[136,137] ([137,138] )[138,139] ][139,140] ][140,141] end=142
```

## parses: tree

```
Program[0,142] sourceType="module"
  body: ExpressionStatement[0,141]
    expression: AssignmentExpression[0,141] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,141]
        elements[0]: CallExpression[3,13]
          callee: ArrowFunctionExpression[4,10]
            body: BlockStatement[8,10]
        elements[1]: CallExpression[14,28]
          callee: FunctionExpression[14,26]
            body: BlockStatement[24,26]
        elements[2]: CallExpression[29,47]
          callee: FunctionExpression[29,45]
            params: RestElement[38,42]
              argument: Identifier[41,42] name="a"
            body: BlockStatement[43,45]
        elements[3]: ObjectExpression[48,67]
          properties[0]: Property[49,50] shorthand kind="init"
            key: Identifier[49,50] name="a"
            value: Identifier[49,50] name="a"
          properties[1]: SpreadElement[51,64]
            argument: CallExpression[54,64]
              callee: ArrowFunctionExpression[55,61]
                body: BlockStatement[59,61]
          properties[2]: Property[65,66] shorthand kind="init"
            key: Identifier[65,66] name="b"
            value: Identifier[65,66] name="b"
        elements[4]: CallExpression[68,82]
          callee: ArrowFunctionExpression[69,79]
            params: AssignmentPattern[70,74]
              left: Identifier[70,71] name="a"
              right: ObjectExpression[72,74]
            body: BlockStatement[77,79]
        elements[5]: CallExpression[83,96]
          callee: ArrowFunctionExpression[84,93]
            params: ObjectPattern[85,88]
              properties: Property[86,87] shorthand kind="init"
                key: Identifier[86,87] name="a"
                value: Identifier[86,87] name="a"
            body: BlockStatement[91,93]
        elements[6]: CallExpression[97,112]
          callee: ArrowFunctionExpression[98,109] async
            body: BlockStatement[107,109]
        elements[7]: CallExpression[113,124]
          callee: ArrowFunctionExpression[114,120]
            body: BlockStatement[118,120]
          arguments: Literal[122,123] value=1 raw="1"
        elements[8]: ArrayExpression[125,140]
          elements: SpreadElement[126,139]
            argument: CallExpression[129,139]
              callee: ArrowFunctionExpression[130,136]
                body: BlockStatement[134,136]
```

## prints {"mode":"beautify"}: code

```
x =
  [
    (() => {})(),
    function() {}(),
    function(...a) {}(),
    { a: a, ...(() => {})(), b: b },
    ((a = {}) => {})(),
    (({ a }) => {})(),
    (async () => {})(),
    (() => {})(1),
    [...(() => {})()]
  ];
```

## prints {"mode":"minify"}: code

```
x=[(()=>{})(),function(){}(),function(...a){}(),{a:a,...(()=>{})(),b:b},((a={})=>{})(),(({a})=>{})(),(async()=>{})(),(()=>{})(1),[...(()=>{})()]];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[void 0,void 0,void 0,{a:a,b:b},((a={})=>{})(),(({a})=>{})(),(async()=>{})(),void 0,[...(()=>{})()]];
```

## prints {"mode":"copy"}: code

```
x=[(()=>{})(),function(){}(),function(...a){}(),{a,...(()=>{})(),b},((a={})=>{})(),(({a})=>{})(),(async()=>{})(),(()=>{})(1),[...(()=>{})()]]

```
