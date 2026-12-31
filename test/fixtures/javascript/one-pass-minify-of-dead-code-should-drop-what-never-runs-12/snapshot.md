## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,11] )[11,12] {[13,14] case[15,19] string[20,25|21,24]="bar" :[25,26] break[27,32] ;[32,33] name[34,37] ([37,38] )[38,39] ;[39,40] default[41,48] :[48,49] name[50,55] ([55,56] )[56,57] ;[57,58] }[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: SwitchStatement[0,60]
    discriminant: Identifier[8,11] name="foo"
    cases[0]: SwitchCase[15,40]
      test: Literal[20,25] value="bar" raw="\"bar\""
      consequent[0]: BreakStatement[27,33]
      consequent[1]: ExpressionStatement[34,40]
        expression: CallExpression[34,39]
          callee: Identifier[34,37] name="bar"
    cases[1]: SwitchCase[41,58]
      consequent: ExpressionStatement[50,58]
        expression: CallExpression[50,57]
          callee: Identifier[50,55] name="other"
```

## prints {"mode":"beautify"}: code

```
switch (foo) {
  case "bar":
    break;
    bar();
  default:
    other();
}
```

## prints {"mode":"minify"}: code

```
switch(foo){case"bar":break;bar();default:other()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
foo!=="bar"&&other();
```

## prints {"mode":"copy"}: code

```
switch (foo) { case "bar": break; bar(); default: other(); }

```
