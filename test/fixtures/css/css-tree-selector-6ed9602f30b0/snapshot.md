## tokenizes: tokens

```
colon[0,1] function[1,16|1,15] dimension[16,21|16,18|18,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[22,33]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,22] name="nth-last-child" name[1,15]
      value: Dimension[16,21] name="n-2" value=3 integer name[18,21] value[16,18]
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-last-child(+3n-2) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-last-child(3n+1){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-last-child(+3n-2){color:red}
```
