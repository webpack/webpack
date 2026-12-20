## tokenizes: tokens

```
[[0,1] ][1,2] instanceof[3,13] name[14,20] ;[20,21] ([22,23] {[23,24] name[25,26] :[26,27] num[28,29] }[30,31] )[31,32] instanceof[33,43] name[44,49] ;[49,50] num[51,52] instanceof[53,63] name[64,68] ;[68,69] name[70,71] instanceof[72,82] name[83,89] ;[89,90] ([91,92] {[92,93] name[94,103] :[103,104] name[105,106] }[107,108] )[108,109] instanceof[110,120] name[121,127] ;[127,128] [[129,130] ][130,131] instanceof[132,142] name[143,146] ;[146,147] [[148,149] ][149,150] instanceof[151,161] name[162,166] ;[166,167] [[168,169] name[169,170] ([170,171] )[171,172] ][172,173] instanceof[174,184] name[185,191] ;[191,192] function[193,201] name[202,203] ([203,204] name[204,210] )[210,211] {[212,213] [[214,215] ][215,216] instanceof[217,227] name[228,234] ;[234,235] }[236,237] end=238
```

## parses: tree

```
Program[0,238] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: BinaryExpression[0,20] operator="instanceof"
      left: ArrayExpression[0,2]
      right: Identifier[14,20] name="Object"
  body[1]: ExpressionStatement[22,50]
    expression: BinaryExpression[22,49] operator="instanceof"
      left: ObjectExpression[23,31]
        properties: Property[25,29] kind="init"
          key: Identifier[25,26] name="a"
          value: Literal[28,29] value=1 raw="1"
      right: Identifier[44,49] name="Array"
  body[2]: ExpressionStatement[51,69]
    expression: BinaryExpression[51,68] operator="instanceof"
      left: Literal[51,52] value=1 raw="1"
      right: Identifier[64,68] name="Date"
  body[3]: ExpressionStatement[70,90]
    expression: BinaryExpression[70,89] operator="instanceof"
      left: Identifier[70,71] name="x"
      right: Identifier[83,89] name="Object"
  body[4]: ExpressionStatement[91,128]
    expression: BinaryExpression[91,127] operator="instanceof"
      left: ObjectExpression[92,108]
        properties: Property[94,106] kind="init"
          key: Identifier[94,103] name="__proto__"
          value: Identifier[105,106] name="p"
      right: Identifier[121,127] name="Object"
  body[5]: ExpressionStatement[129,147]
    expression: BinaryExpression[129,146] operator="instanceof"
      left: ArrayExpression[129,131]
      right: Identifier[143,146] name="Map"
  body[6]: ExpressionStatement[148,167]
    expression: BinaryExpression[148,166] operator="instanceof"
      left: ArrayExpression[148,150]
      right: Identifier[162,166] name="Math"
  body[7]: ExpressionStatement[168,192]
    expression: BinaryExpression[168,191] operator="instanceof"
      left: ArrayExpression[168,173]
        elements: CallExpression[169,172]
          callee: Identifier[169,170] name="g"
      right: Identifier[185,191] name="Object"
  body[8]: FunctionDeclaration[193,237]
    id: Identifier[202,203] name="f"
    params: Identifier[204,210] name="Object"
    body: BlockStatement[212,237]
      body: ExpressionStatement[214,235]
        expression: BinaryExpression[214,234] operator="instanceof"
          left: ArrayExpression[214,216]
          right: Identifier[228,234] name="Object"
```

## prints {"mode":"beautify"}: code

```
[] instanceof Object;
({ a: 1 }) instanceof Array;
1 instanceof Date;
x instanceof Object;
({ __proto__: p }) instanceof Object;
[] instanceof Map;
[] instanceof Math;
[g()] instanceof Object;
function f(Object) {
  [] instanceof Object;
}
```

## prints {"mode":"minify"}: code

```
[]instanceof Object;({a:1})instanceof Array;1 instanceof Date;x instanceof Object;({__proto__:p})instanceof Object;[]instanceof Map;[]instanceof Math;[g()]instanceof Object;function f(Object){[]instanceof Object}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
x instanceof Object,{__proto__:p}instanceof Object,[]instanceof Map,[]instanceof Math,[g()]instanceof Object;function f(Object){[]instanceof Object}
```

## prints {"mode":"copy"}: code

```
[] instanceof Object;
({ a: 1 }) instanceof Array;
1 instanceof Date;
x instanceof Object;
({ __proto__: p }) instanceof Object;
[] instanceof Map;
[] instanceof Math;
[g()] instanceof Object;
function f(Object) { [] instanceof Object; }

```
