## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[11,13] =[14,15] num[16,17] ;[17,18] name[19,20] ([20,21] typeof[21,27] name[28,29] ,[29,30] name[31,32] in[33,35] name[36,38] ,[38,39] void[40,44] name[45,47] ,[47,48] new[49,52] name[53,54] ([54,55] )[55,56] ,[56,57] name[58,59] instanceof[60,70] name[71,72] )[72,73] ;[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="ä"
      init: Literal[8,9] value=1 raw="1"
    declarations[1]: VariableDeclarator[11,17]
      id: Identifier[11,13] name="𐊧"
      init: Literal[16,17] value=2 raw="2"
  body[1]: ExpressionStatement[19,74]
    expression: CallExpression[19,73]
      callee: Identifier[19,20] name="f"
      arguments[0]: UnaryExpression[21,29] prefix operator="typeof"
        argument: Identifier[28,29] name="ä"
      arguments[1]: BinaryExpression[31,38] operator="in"
        left: Identifier[31,32] name="ä"
        right: Identifier[36,38] name="𐊧"
      arguments[2]: UnaryExpression[40,47] prefix operator="void"
        argument: Identifier[45,47] name="𐊧"
      arguments[3]: NewExpression[49,56]
        callee: Identifier[53,54] name="ä"
      arguments[4]: BinaryExpression[58,72] operator="instanceof"
        left: Identifier[58,59] name="ä"
        right: Identifier[71,72] name="ä"
```

## prints {"mode":"beautify"}: code

```
var ä = 1, 𐊧 = 2;
f(typeof ä, ä in 𐊧, void 𐊧, new ä(), ä instanceof ä);
```

## prints {"mode":"minify"}: code

```
var ä=1,𐊧=2;f(typeof ä,ä in 𐊧,void 𐊧,new ä,ä instanceof ä);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
var \u00e4=1,\u{102a7}=2;f(typeof \u00e4,\u00e4 in \u{102a7},void \u{102a7},new \u00e4,\u00e4 instanceof \u00e4);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
var ä=1,𐊧=2
f(typeof ä,ä in 𐊧,void 𐊧,new ä,ä instanceof ä)

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
var ä=1,𐊧=2;f(typeof ä,ä in 𐊧,void 𐊧,new ä,ä instanceof ä);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
var ä=1,𐊧=2;f(typeof ä,ä in 𐊧,void 𐊧,new ä,ä instanceof ä);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
var ä=1,𐊧=2;f(typeof ä,ä in 𐊧,void 𐊧,new ä,ä instanceof ä);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
var ä=1,𐊧=2;f(typeof ä,ä in 𐊧,void 𐊧,new ä,ä instanceof ä);
```

## prints {"mode":"copy"}: code

```
var ä = 1, 𐊧 = 2; f(typeof ä, ä in 𐊧, void 𐊧, new ä(), ä instanceof ä);
```
