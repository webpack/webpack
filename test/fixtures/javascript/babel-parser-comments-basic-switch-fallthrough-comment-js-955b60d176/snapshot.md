## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,10] )[10,11] {[12,13] comment[18,24|20,24|18,20]// case[29,33] num[34,35] :[35,36] comment[45,61|47,61|45,47]// case[66,70] num[71,72] :[72,73] name[82,86] ([86,87] )[87,88] ;[88,89] }[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body: SwitchStatement[0,91]
    discriminant: Identifier[7,10] name="foo"
    cases[0]: SwitchCase[29,36]
      test: Literal[34,35] value=1 raw="1"
    cases[1]: SwitchCase[66,89]
      test: Literal[71,72] value=2 raw="2"
      consequent: ExpressionStatement[82,89]
        expression: CallExpression[82,88]
          callee: Identifier[82,86] name="doIt"
```

## prints {"mode":"beautify"}: code

```
switch (foo) {
  case 1:
  case 2:
    doIt();
}
```

## prints {"mode":"minify"}: code

```
switch(foo){case 1:case 2:doIt()}
```

## prints {"mode":"copy"}: code

```
switch(foo) {
    // foo
    case 1:
        // falls through
    case 2:
        doIt();
}

```
