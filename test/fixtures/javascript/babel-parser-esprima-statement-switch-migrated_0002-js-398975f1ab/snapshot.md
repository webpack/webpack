## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,14] )[14,15] {[16,17] case[18,22] num[23,25] :[25,26] name[27,29] ([29,30] )[30,31] ;[31,32] break[33,38] ;[38,39] default[40,47] :[47,48] break[49,54] }[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: SwitchStatement[0,56]
    discriminant: Identifier[8,14] name="answer"
    cases[0]: SwitchCase[18,39]
      test: Literal[23,25] value=42 raw="42"
      consequent[0]: ExpressionStatement[27,32]
        expression: CallExpression[27,31]
          callee: Identifier[27,29] name="hi"
      consequent[1]: BreakStatement[33,39]
    cases[1]: SwitchCase[40,54]
      consequent: BreakStatement[49,54]
```

## prints {"mode":"beautify"}: code

```
switch (answer) {
  case 42:
    hi();
    break;
  default:
    break;
}
```

## prints {"mode":"minify"}: code

```
switch(answer){case 42:hi();break;default:break}
```

## prints {"mode":"copy"}: code

```
switch (answer) { case 42: hi(); break; default: break }

```
