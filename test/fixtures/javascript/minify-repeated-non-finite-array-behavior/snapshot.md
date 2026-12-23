## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] name[14,17] ,[17,18] num[19,20] /[21,22] num[23,24] ,[24,25] +/-[26,27] num[27,28] /[29,30] num[31,32] ,[32,33] num[34,35] /[36,37] +/-[38,39] num[39,40] ,[40,41] num[42,43] /[44,45] num[46,47] ][47,48] ;[48,49] name[50,57] .[57,58] name[58,61] ([61,62] name[62,68] .[68,69] name[69,72] ([72,73] name[73,78] =>[79,81] name[82,88] .[88,89] name[89,94] ([94,95] name[95,100] )[100,101] ?[102,103] string[104,109|105,108]="nan" :[110,111] name[112,117] ==/!=/===/!==[118,121] name[122,130] ?[131,132] string[133,139|134,138]="+inf" :[140,141] name[142,147] ==/!=/===/!==[148,151] +/-[152,153] name[153,161] ?[162,163] string[164,170|165,169]="-inf" :[171,172] name[173,179] ([179,180] name[180,185] )[185,186] )[186,187] .[187,188] name[188,192] ([192,193] )[193,194] )[194,195] ;[195,196] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body[0]: VariableDeclaration[0,49] kind="var"
    declarations: VariableDeclarator[4,48]
      id: Identifier[4,10] name="values"
      init: ArrayExpression[13,48]
        elements[0]: Identifier[14,17] name="NaN"
        elements[1]: BinaryExpression[19,24] operator="/"
          left: Literal[19,20] value=1 raw="1"
          right: Literal[23,24] value=0 raw="0"
        elements[2]: BinaryExpression[26,32] operator="/"
          left: UnaryExpression[26,28] prefix operator="-"
            argument: Literal[27,28] value=1 raw="1"
          right: Literal[31,32] value=0 raw="0"
        elements[3]: BinaryExpression[34,40] operator="/"
          left: Literal[34,35] value=1 raw="1"
          right: UnaryExpression[38,40] prefix operator="-"
            argument: Literal[39,40] value=0 raw="0"
        elements[4]: BinaryExpression[42,47] operator="/"
          left: Literal[42,43] value=0 raw="0"
          right: Literal[46,47] value=0 raw="0"
  body[1]: ExpressionStatement[50,196]
    expression: CallExpression[50,195]
      callee: MemberExpression[50,61]
        object: Identifier[50,57] name="console"
        property: Identifier[58,61] name="log"
      arguments: CallExpression[62,194]
        callee: MemberExpression[62,192]
          object: CallExpression[62,187]
            callee: MemberExpression[62,72]
              object: Identifier[62,68] name="values"
              property: Identifier[69,72] name="map"
            arguments: ArrowFunctionExpression[73,186] expression
              params: Identifier[73,78] name="value"
              body: ConditionalExpression[82,186]
                test: CallExpression[82,101]
                  callee: MemberExpression[82,94]
                    object: Identifier[82,88] name="Number"
                    property: Identifier[89,94] name="isNaN"
                  arguments: Identifier[95,100] name="value"
                consequent: Literal[104,109] value="nan" raw="\"nan\""
                alternate: ConditionalExpression[112,186]
                  test: BinaryExpression[112,130] operator="==="
                    left: Identifier[112,117] name="value"
                    right: Identifier[122,130] name="Infinity"
                  consequent: Literal[133,139] value="+inf" raw="\"+inf\""
                  alternate: ConditionalExpression[142,186]
                    test: BinaryExpression[142,161] operator="==="
                      left: Identifier[142,147] name="value"
                      right: UnaryExpression[152,161] prefix operator="-"
                        argument: Identifier[153,161] name="Infinity"
                    consequent: Literal[164,170] value="-inf" raw="\"-inf\""
                    alternate: CallExpression[173,186]
                      callee: Identifier[173,179] name="String"
                      arguments: Identifier[180,185] name="value"
          property: Identifier[188,192] name="join"
```

## prints {"mode":"beautify"}: code

```
var values = [NaN, 1 / 0, -1 / 0, 1 / -0, 0 / 0];
console.log(
  values.map(
    (value) => Number.isNaN(value) ? "nan" : value ===
      Infinity ? "+inf" : value === -Infinity ? "-inf" : String(value)
  )
    .join()
);
```

## prints {"mode":"minify"}: code

```
var values=[NaN,1/0,-1/0,1/-0,0/0];console.log(values.map(value=>Number.isNaN(value)?"nan":value===Infinity?"+inf":value===-Infinity?"-inf":String(value)).join());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
var values=[0/0,1/0,-1/0,-1/0,0/0];console.log(values.map(value=>Number.isNaN(value)?"nan":value===1/0?"+inf":value===-1/0?"-inf":String(value)).join());
```

## prints {"mode":"copy"}: code

```
var values = [NaN, 1 / 0, -1 / 0, 1 / -0, 0 / 0];
console.log(values.map(value => Number.isNaN(value) ? "nan" : value === Infinity ? "+inf" : value === -Infinity ? "-inf" : String(value)).join());

```

## prints {"mode":"minify","compress":{"ie8":true},"mangle":false,"module":false}: code

```
var values=[NaN,1/0,-1/0,1/-0,0/0];console.log(values.map(value=>Number.isNaN(value)?"nan":value===Infinity?"+inf":value===-Infinity?"-inf":String(value)).join());
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"format":{"keepNumbers":true}}: code

```
var values=[NaN,1/0,-1/0,1/-0,NaN];console.log(values.map(value=>Number.isNaN(value)?"nan":value===1/0?"+inf":value===-1/0?"-inf":String(value)).join());
```

## prints {"mode":"beautify","compress":{},"mangle":false,"module":false}: code

```
var values = [NaN, 1 / 0, -1 / 0, 1 / -0, NaN];
console.log(
  values.map(
    (value) => Number.isNaN(value) ? "nan" : value ===
      1 / 0 ? "+inf" : value === -1 / 0 ? "-inf" : String(value)
  )
    .join()
);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
var values=[0/0,1/0,-1/0,-1/0,0/0];console.log(values.map(value=>Number.isNaN(value)?`nan`:value===1/0?`+inf`:value===-1/0?`-inf`:String(value)).join());
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"hoist_props":true,"reduce_vars":true,"toplevel":true,"unused":true},"mangle":false,"module":false,"ecma":2020}: code

```
console.log([0/0,1/0,-1/0,-1/0,0/0].map(value=>Number.isNaN(value)?`nan`:value===1/0?`+inf`:value===-1/0?`-inf`:String(value)).join());
```

## prints {"mode":"minify","compress":{"evaluate":false,"hoist_props":false},"mangle":false,"module":false,"ecma":2020}: code

```
var values=[0/0,1/0,-1/0,-1/0,0/0];console.log(values.map(value=>Number.isNaN(value)?`nan`:value===1/0?`+inf`:value===-1/0?`-inf`:String(value)).join());
```
