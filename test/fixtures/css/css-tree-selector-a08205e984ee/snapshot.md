## tokenizes: tokens

```
colon[0,1] function[1,16|1,15] dimension[16,32|16,22|22,32]integer right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[33,44]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,33] name="nth-last-child" name[1,15]
      value: Dimension[16,32] name="n-12345678" value=123456 integer name[22,32] value[16,22]
    declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
      value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-last-child(123456n-12345678) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-last-child(123456n+123378){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-last-child(123456n-12345678){color:red}
```
