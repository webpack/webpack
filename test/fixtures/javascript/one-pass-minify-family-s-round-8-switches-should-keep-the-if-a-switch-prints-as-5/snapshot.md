## tokenizes: tokens

```
switch[0,6] ([6,7] function[7,15] ([15,16] )[16,17] {[17,18] }[18,19] .[19,20] name[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] name[30,31] ([31,32] )[32,33] ;[33,34] break[34,39] ;[39,40] default[40,47] :[47,48] name[48,49] ([49,50] )[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: SwitchStatement[0,52]
    discriminant: MemberExpression[7,21]
      object: FunctionExpression[7,19]
        body: BlockStatement[17,19]
      property: Identifier[20,21] name="x"
    cases[0]: SwitchCase[23,40]
      test: Literal[28,29] value=1 raw="1"
      consequent[0]: ExpressionStatement[30,34]
        expression: CallExpression[30,33]
          callee: Identifier[30,31] name="f"
      consequent[1]: BreakStatement[34,40]
    cases[1]: SwitchCase[40,51]
      consequent: ExpressionStatement[48,51]
        expression: CallExpression[48,51]
          callee: Identifier[48,49] name="g"
```

## prints {"mode":"beautify"}: code

```
switch (function () {}.x) {
  case 1:
  f();
  break;
  default:
  g();
}
```

## prints {"mode":"minify"}: code

```
switch(function(){}.x){case 1:f();break;default:g()}
```

## prints {"mode":"copy"}: code

```
switch(function(){}.x){case 1:f();break;default:g()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
if(function(){}.x===1)f();else g();
```
