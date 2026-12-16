## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] ([13,14] name[14,15] )[15,16] =>[17,19] ([20,21] name[21,22] )[22,23] =>[24,26] ([27,28] name[28,29] )[29,30] =>[31,33] ([34,35] name[35,36] )[36,37] =>[38,40] ([41,42] name[42,43] )[43,44] =>[45,47] ([50,51] {[51,52] name[53,56] :[56,57] name[58,61] ,[61,62] name[63,66] :[66,67] name[68,71] ,[71,72] name[73,76] :[76,77] name[78,81] }[82,83] )[83,84] ;[84,85] name[87,90] ([90,91] ([91,92] )[92,93] =>[94,96] ([97,98] [[98,99] comment[102,112|104,112|102,104]// name[115,118] ][119,120] )[120,121] )[121,122] ;[122,123] name[125,128] ([128,129] ([129,130] )[130,131] =>[132,134] ([135,136] {[136,137] comment[140,150|142,150|140,142]// name[153,156] }[157,158] )[158,159] )[159,160] ;[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: VariableDeclaration[0,85] kind="const"
    declarations: VariableDeclarator[6,84]
      id: Identifier[6,10] name="fn12"
      init: ArrowFunctionExpression[13,84] expression
        params: Identifier[14,15] name="a"
        body: ArrowFunctionExpression[20,84] expression
          params: Identifier[21,22] name="b"
          body: ArrowFunctionExpression[27,84] expression
            params: Identifier[28,29] name="c"
            body: ArrowFunctionExpression[34,84] expression
              params: Identifier[35,36] name="d"
              body: ArrowFunctionExpression[41,84] expression
                params: Identifier[42,43] name="e"
                body: ObjectExpression[51,83]
                  properties[0]: Property[53,61] kind="init"
                    key: Identifier[53,56] name="foo"
                    value: Identifier[58,61] name="bar"
                  properties[1]: Property[63,71] kind="init"
                    key: Identifier[63,66] name="bar"
                    value: Identifier[68,71] name="baz"
                  properties[2]: Property[73,81] kind="init"
                    key: Identifier[73,76] name="baz"
                    value: Identifier[78,81] name="foo"
  body[1]: ExpressionStatement[87,123]
    expression: CallExpression[87,122]
      callee: Identifier[87,90] name="map"
      arguments: ArrowFunctionExpression[91,121] expression
        body: ArrayExpression[98,120]
          elements: Identifier[115,118] name="foo"
  body[2]: ExpressionStatement[125,161]
    expression: CallExpression[125,160]
      callee: Identifier[125,128] name="map"
      arguments: ArrowFunctionExpression[129,159] expression
        body: ObjectExpression[136,158]
          properties: Property[153,156] shorthand kind="init"
            key: Identifier[153,156] name="foo"
            value: Identifier[153,156] name="foo"
```

## prints {"mode":"beautify"}: code

```
const fn12 = (a) => (b) => (c) => (d) => (e) => (
  { foo: bar, bar: baz, baz: foo }
);

map(() => [foo]);

map(
  () => (
    {
      foo: foo,
    }
  )
);
```

## prints {"mode":"minify"}: code

```
const fn12=a=>b=>c=>d=>e=>({foo:bar,bar:baz,baz:foo});map(()=>[foo]);map(()=>({foo:foo}));
```

## prints {"mode":"copy"}: code

```
const fn12 = (a) => (b) => (c) => (d) => (e) =>
  ({ foo: bar, bar: baz, baz: foo });

map(() => ([
  // comment
  foo
]));

map(() => ({
  // comment
  foo
}));

```
