## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] ([21,22] name[22,23] ([23,24] )[24,25] ,[25,26] {[26,27] }[27,28] )[28,29] ?.[29,31] name[31,32] ,[32,33] [[33,34] num[34,35] ][35,36] ?.[36,38] name[38,39] ,[39,40] ([40,41] void[41,45] num[46,47] )[47,48] ?.[48,50] name[50,51] ,[51,52] null[52,56] ?.[56,58] name[58,59] ,[59,60] `[60,61] template[61,62] `[62,63] ?.[63,65] name[65,71] ,[71,72] ([72,73] num[73,74] +/-[74,75] name[75,76] )[76,77] ?.[77,79] name[79,80] ,[80,81] ([81,82] +/-[82,83] name[83,84] )[84,85] ?.[85,87] name[87,88] ,[88,89] ([89,90] void[90,94] name[95,96] )[96,97] ?.[97,99] name[99,100] ,[100,101] ([101,102] function[102,110] ([110,111] )[111,112] {[112,113] }[113,114] )[114,115] ?.[115,117] ([117,118] )[118,119] ,[119,120] ([120,121] name[121,122] ([122,123] )[123,124] ,[124,125] name[125,126] )[126,127] ?.[127,129] name[129,130] ][130,131] }[131,132] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body: FunctionDeclaration[0,132]
    id: Identifier[9,10] name="t"
    params: Identifier[11,12] name="g"
    body: BlockStatement[13,132]
      body: ReturnStatement[14,131]
        argument: ArrayExpression[20,131]
          elements[0]: ChainExpression[21,32]
            expression: MemberExpression[21,32] optional
              object: SequenceExpression[22,28]
                expressions[0]: CallExpression[22,25]
                  callee: Identifier[22,23] name="g"
                expressions[1]: ObjectExpression[26,28]
              property: Identifier[31,32] name="b"
          elements[1]: ChainExpression[33,39]
            expression: MemberExpression[33,39] optional
              object: ArrayExpression[33,36]
                elements: Literal[34,35] value=1 raw="1"
              property: Identifier[38,39] name="x"
          elements[2]: ChainExpression[40,51]
            expression: MemberExpression[40,51] optional
              object: UnaryExpression[41,47] prefix operator="void"
                argument: Literal[46,47] value=0 raw="0"
              property: Identifier[50,51] name="x"
          elements[3]: ChainExpression[52,59]
            expression: MemberExpression[52,59] optional
              object: Literal[52,56] raw="null"
              property: Identifier[58,59] name="x"
          elements[4]: ChainExpression[60,71]
            expression: MemberExpression[60,71] optional
              object: TemplateLiteral[60,63]
                quasis: TemplateElement[61,62] value={"raw":"a","cooked":"a"} tail
              property: Identifier[65,71] name="length"
          elements[5]: ChainExpression[72,80]
            expression: MemberExpression[72,80] optional
              object: BinaryExpression[73,76] operator="+"
                left: Literal[73,74] value=1 raw="1"
                right: Identifier[75,76] name="a"
              property: Identifier[79,80] name="b"
          elements[6]: ChainExpression[81,88]
            expression: MemberExpression[81,88] optional
              object: UnaryExpression[82,84] prefix operator="-"
                argument: Identifier[83,84] name="a"
              property: Identifier[87,88] name="b"
          elements[7]: ChainExpression[89,100]
            expression: MemberExpression[89,100] optional
              object: UnaryExpression[90,96] prefix operator="void"
                argument: Identifier[95,96] name="a"
              property: Identifier[99,100] name="b"
          elements[8]: ChainExpression[101,119]
            expression: CallExpression[101,119] optional
              callee: FunctionExpression[102,114]
                body: BlockStatement[112,114]
          elements[9]: ChainExpression[120,130]
            expression: MemberExpression[120,130] optional
              object: SequenceExpression[121,126]
                expressions[0]: CallExpression[121,124]
                  callee: Identifier[121,122] name="g"
                expressions[1]: Identifier[125,126] name="a"
              property: Identifier[129,130] name="b"
```

## prints {"mode":"beautify"}: code

```
function t(g) {
  return [
    (g(), {})?.b,
    [1]?.x,
    (void 0)?.x,
    null?.x,
    `a`?.length,
    (1 + a)?.b,
    (-a)?.b,
    (void a)?.b,
    function () {}?.(),
    (g(), a)?.b
  ];
}
```

## prints {"mode":"minify"}: code

```
function t(g){return[(g(),{})?.b,[1]?.x,(void 0)?.x,null?.x,`a`?.length,(1+a)?.b,(-a)?.b,(void a)?.b,function(){}?.(),(g(),a)?.b]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function t(n){return[(n(),{}).b,[1].x,void 0,void 0,"a".length,(1+a).b,(-a).b,(void a)?.b,function(){}(),(n(),a)?.b]}
```

## prints {"mode":"copy"}: code

```
function t(g){return[(g(),{})?.b,[1]?.x,(void 0)?.x,null?.x,`a`?.length,(1+a)?.b,(-a)?.b,(void a)?.b,(function(){})?.(),(g(),a)?.b]}
```
