## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] ([8,9] )[9,10] )[10,11] {[11,12] case[12,16] num[17,18] :[18,19] case[19,23] num[24,25] :[25,26] name[26,27] ([27,28] )[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: SwitchStatement[0,30]
    discriminant: CallExpression[7,10]
      callee: Identifier[7,8] name="x"
    cases[0]: SwitchCase[12,19]
      test: Literal[17,18] value=1 raw="1"
    cases[1]: SwitchCase[19,29]
      test: Literal[24,25] value=2 raw="2"
      consequent: ExpressionStatement[26,29]
        expression: CallExpression[26,29]
          callee: Identifier[26,27] name="g"
```

## prints {"mode":"beautify"}: code

```
switch (x()) {
  case 1:
  case 2:
    g();
}
```

## prints {"mode":"minify"}: code

```
switch(x()){case 1:case 2:g()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
switch(x()){case 1:case 2:g()}
```

## prints {"mode":"copy"}: code

```
switch(x()){case 1:case 2:g()}
```
