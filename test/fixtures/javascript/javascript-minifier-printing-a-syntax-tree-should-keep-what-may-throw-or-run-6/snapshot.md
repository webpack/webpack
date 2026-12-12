## tokenizes: tokens

```
name[0,1] ([1,2] function[2,10] ([11,12] name[12,13] )[13,14] {[15,16] ([17,18] num[18,19] )[19,20] [[20,21] name[21,22] ][22,23] ;[23,24] name[25,26] [[26,27] num[27,28] ][28,29] ;[29,30] name[31,32] [[32,33] string[33,36|34,35]="a" ][36,37] ;[37,38] }[39,40] )[40,41] ;[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: CallExpression[0,41]
      callee: Identifier[0,1] name="t"
      arguments: FunctionExpression[2,40]
        params: Identifier[12,13] name="k"
        body: BlockStatement[15,40]
          body[0]: ExpressionStatement[17,24]
            expression: MemberExpression[17,23] computed
              object: Literal[18,19] value=0 raw="0"
              property: Identifier[21,22] name="k"
          body[1]: ExpressionStatement[25,30]
            expression: MemberExpression[25,29] computed
              object: Identifier[25,26] name="o"
              property: Literal[27,28] value=1 raw="1"
          body[2]: ExpressionStatement[31,38]
            expression: MemberExpression[31,37] computed
              object: Identifier[31,32] name="o"
              property: Literal[33,36] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
t(
  function(k) {
    (0)[k];
    o[1];
    o["a"];
  }
);
```

## prints {"mode":"minify"}: code

```
t(function(k){(0)[k];o[1];o["a"]});
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
t(function(k){o[1],o.a});
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":{}}: code

```
t(function(k){(0)[k],o[1],o.a});
```

## prints {"mode":"copy"}: code

```
t(function (k) { (0)[k]; o[1]; o["a"]; });
```
