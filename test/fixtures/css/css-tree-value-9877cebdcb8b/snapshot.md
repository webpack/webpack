## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,15|4,14] left-parenthesis[15,16] right-parenthesis[16,17] right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="p" name[2,3] value[4,18]
      value: Function[4,18] name="expression" name[4,14]
        value: SimpleBlock[15,17] value="("
```

## prints {"mode":"beautify"}: code

```
a {
  p: expression(());
}

```

## prints {"mode":"minify"}: code

```
a{p:expression(())}
```

## prints {"mode":"copy"}: code

```
a{p:expression(())}
```
