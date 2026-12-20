## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] {[21,22] name[23,26] name[27,28] ;[28,29] var[30,33] name[34,35] ;[35,36] }[37,38] }[39,40] name[41,42] ;[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: SwitchStatement[0,40]
    discriminant: Identifier[8,9] name="a"
    cases: SwitchCase[13,38]
      test: Literal[18,19] value=1 raw="1"
      consequent: BlockStatement[21,38]
        body[0]: VariableDeclaration[23,29] kind="let"
          declarations: VariableDeclarator[27,28]
            id: Identifier[27,28] name="c"
        body[1]: VariableDeclaration[30,36] kind="var"
          declarations: VariableDeclarator[34,35]
            id: Identifier[34,35] name="d"
  body[1]: ExpressionStatement[41,43]
    expression: Identifier[41,42] name="d"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
  {
    let c;
    var d;
  }
}
d;
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:{let c;var d}}d;
```

## prints {"mode":"copy"}: code

```
switch (a) { case 1: { let c; var d; } } d;
```
