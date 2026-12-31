## tokenizes: tokens

```
switch[0,6] ([6,7] num[7,8] )[8,9] {[9,10] case[10,14] num[15,16] :[16,17] name[17,18] ;[18,19] }[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: SwitchStatement[0,20]
    discriminant: Literal[7,8] value=0 raw="0"
    cases: SwitchCase[10,19]
      test: Literal[15,16] value=1 raw="1"
      consequent: ExpressionStatement[17,19]
        expression: Identifier[17,18] name="x"
```

## prints {"mode":"beautify"}: code

```
switch (0) {
  case 1:
    x;
}
```

## prints {"mode":"minify"}: code

```
switch(0){case 1:x}
```

## prints {"mode":"copy"}: code

```
switch(0){case 1:x;}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"break"}]}}: code

```
switch(0){case 1:break}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"replace","with":"break"}]}}: visits

```
ExpressionStatement[17,19] !replace
```
