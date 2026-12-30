## tokenizes: tokens

```
switch[0,6] ([7,8] num[8,9] )[9,10] {[11,12] case[23,27] name[28,31] :[31,32] name[45,48] ([48,49] )[49,50] ;[50,51] case[62,66] num[67,68] :[68,69] name[82,87] ([87,88] )[88,89] ;[89,90] }[99,100] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body: SwitchStatement[0,100]
    discriminant: Literal[8,9] value=1 raw="1"
    cases[0]: SwitchCase[23,51]
      test: Identifier[28,31] name="bar"
      consequent: ExpressionStatement[45,51]
        expression: CallExpression[45,50]
          callee: Identifier[45,48] name="bar"
    cases[1]: SwitchCase[62,90]
      test: Literal[67,68] value=1 raw="1"
      consequent: ExpressionStatement[82,90]
        expression: CallExpression[82,89]
          callee: Identifier[82,87] name="other"
```

## prints {"mode":"beautify"}: code

```
switch (1) {
  case bar:
    bar();
  case 1:
    other();
}
```

## prints {"mode":"minify"}: code

```
switch(1){case bar:bar();case 1:other()}
```

## prints {"compress":{"defaults":false,"dead_code":true,"switches":true,"evaluate":true},"mangle":false,"mode":"minify"}: code

```
bar===1&&bar();other();
```

## prints {"mode":"copy"}: code

```
switch (1) {
          case bar:
            bar();
          case 1:
            other();
        }

```
