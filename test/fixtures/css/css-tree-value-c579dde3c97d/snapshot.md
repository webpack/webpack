## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,15|4,14] left-parenthesis[15,16] right-parenthesis[16,17] left-parenthesis[17,18] right-parenthesis[18,19] right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="p" name[2,3] value[4,20]
      value: Function[4,20] name="expression" name[4,14]
        value[0]: SimpleBlock[15,17] value="("
        value[1]: SimpleBlock[17,19] value="("
```

## prints {"mode":"beautify"}: code

```
a {
  p: expression(()());
}

```

## prints {"mode":"minify"}: code

```
a{p:expression(()())}
```

## prints {"mode":"copy"}: code

```
a{p:expression(()())}
```
