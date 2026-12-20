## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,15|4,14] function[15,26|15,25] right-parenthesis[26,27] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="p" name[2,3] value[4,28]
      value: Function[4,28] name="expression" name[4,14]
        value: Function[15,27] name="expression" name[15,25]
```

## prints {"mode":"beautify"}: code

```
a {
  p: expression(expression());
}

```

## prints {"mode":"minify"}: code

```
a{p:expression(expression())}
```

## prints {"mode":"copy"}: code

```
a{p:expression(expression())}
```
