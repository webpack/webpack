## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] name[21,22] ([22,23] )[23,24] ;[24,25] default[26,33] :[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: SwitchStatement[0,36]
    discriminant: Identifier[8,9] name="s"
    cases[0]: SwitchCase[13,25]
      test: Literal[18,19] value=1 raw="1"
      consequent: ExpressionStatement[21,25]
        expression: CallExpression[21,24]
          callee: Identifier[21,22] name="t"
    cases[1]: SwitchCase[26,34]
```

## prints {"mode":"beautify"}: code

```
switch (s) {
  case 1:
    t();
  default:
}
```

## prints {"mode":"minify"}: code

```
switch(s){case 1:t();default:}
```

## prints {"mode":"copy"}: code

```
switch (s) { case 1: t(); default: }
```
