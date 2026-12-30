## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] )[8,9] {[10,11] case[12,16] num[17,18] :[18,19] {[20,21] }[21,22] regexp[23,28|24,27]=/foo/ }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: SwitchStatement[0,30]
    discriminant: Identifier[7,8] name="a"
    cases: SwitchCase[12,28]
      test: Literal[17,18] value=1 raw="1"
      consequent[0]: BlockStatement[20,22]
      consequent[1]: ExpressionStatement[23,28]
        expression: Literal[23,28] raw="/foo/"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
    {}
    /foo/;
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:{}/foo/}
```

## prints {"mode":"copy"}: code

```
switch(a) { case 1: {}
/foo/ }
```
