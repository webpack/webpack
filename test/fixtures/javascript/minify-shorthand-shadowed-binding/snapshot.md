## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] const[28,33] name[34,39] =[40,41] {[42,43] name[44,49] }[50,51] ;[51,52] return[54,60] [[61,62] name[62,67] .[67,68] name[68,73] ,[73,74] [[75,76] name[76,81] +/-[82,83] num[84,85] ][85,86] .[86,87] name[87,90] ([90,91] name[91,96] =>[97,99] ([100,101] {[101,102] name[103,108] }[109,110] )[110,111] )[111,112] [[112,113] num[113,114] ][114,115] .[115,116] name[116,121] ][121,122] ;[122,123] }[124,125] name[126,133] .[133,134] name[134,137] ([137,138] name[138,146] ([146,147] num[147,148] )[148,149] .[149,150] name[150,154] ([154,155] )[155,156] )[156,157] ;[157,158] end=159
```

## parses: tree

```
Program[0,159] sourceType="module"
  body[0]: FunctionDeclaration[0,125]
    id: Identifier[9,17] name="describe"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,125]
      body[0]: VariableDeclaration[28,52] kind="const"
        declarations: VariableDeclarator[34,51]
          id: Identifier[34,39] name="outer"
          init: ObjectExpression[42,51]
            properties: Property[44,49] shorthand kind="init"
              key: Identifier[44,49] name="value"
              value: Identifier[44,49] name="value"
      body[1]: ReturnStatement[54,123]
        argument: ArrayExpression[61,122]
          elements[0]: MemberExpression[62,73]
            object: Identifier[62,67] name="outer"
            property: Identifier[68,73] name="value"
          elements[1]: MemberExpression[75,121]
            object: MemberExpression[75,115] computed
              object: CallExpression[75,112]
                callee: MemberExpression[75,90]
                  object: ArrayExpression[75,86]
                    elements: BinaryExpression[76,85] operator="+"
                      left: Identifier[76,81] name="value"
                      right: Literal[84,85] value=1 raw="1"
                  property: Identifier[87,90] name="map"
                arguments: ArrowFunctionExpression[91,111] expression
                  params: Identifier[91,96] name="value"
                  body: ObjectExpression[101,110]
                    properties: Property[103,108] shorthand kind="init"
                      key: Identifier[103,108] name="value"
                      value: Identifier[103,108] name="value"
              property: Literal[113,114] value=0 raw="0"
            property: Identifier[116,121] name="value"
  body[1]: ExpressionStatement[126,158]
    expression: CallExpression[126,157]
      callee: MemberExpression[126,137]
        object: Identifier[126,133] name="console"
        property: Identifier[134,137] name="log"
      arguments: CallExpression[138,156]
        callee: MemberExpression[138,154]
          object: CallExpression[138,149]
            callee: Identifier[138,146] name="describe"
            arguments: Literal[147,148] value=4 raw="4"
          property: Identifier[150,154] name="join"
```

## prints {"mode":"beautify"}: code

```
function describe(value) {
  const outer = { value: value };
  return [outer.value, [value + 1].map((value) => ({ value: value }))[0].value];
}
console.log(describe(4).join());
```

## prints {"mode":"minify"}: code

```
function describe(value){const outer={value:value};return[outer.value,[value+1].map(value=>({value:value}))[0].value]}console.log(describe(4).join());
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script","format":{"shorthand":true}}: code

```
function describe(e){return[{value:e}.value,[e+1].map(e=>({value:e}))[0].value]}console.log(describe(4).join());
```

## prints {"mode":"copy"}: code

```
function describe(value) {
	const outer = { value };
	return [outer.value, [value + 1].map(value => ({ value }))[0].value];
}
console.log(describe(4).join());

```
