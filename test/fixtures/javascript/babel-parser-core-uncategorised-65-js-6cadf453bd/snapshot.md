## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,14] )[14,15] {[16,17] case[18,22] num[23,25] :[25,26] comment[27,40|29,38|27,29]/* name[41,46] ([46,47] )[47,48] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: SwitchStatement[0,50]
    discriminant: Identifier[8,14] name="answer"
    cases: SwitchCase[18,48]
      test: Literal[23,25] value=42 raw="42"
      consequent: ExpressionStatement[41,48]
        expression: CallExpression[41,48]
          callee: Identifier[41,46] name="bingo"
```

## prints {"mode":"beautify"}: code

```
switch (answer) {
  case 42:
    bingo();
}
```

## prints {"mode":"minify"}: code

```
switch(answer){case 42:bingo()}
```

## prints {"mode":"copy"}: code

```
switch (answer) { case 42: /* perfect */ bingo() }
```
