## tokenizes: tokens

```
colon[0,1] function[1,16|1,15] dimension[16,18|16,17|17,18]integer number[18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[21,32]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,21] name="nth-last-child" name[1,15]
      value[0]: Dimension[16,18] name="n" value=2 integer name[17,18] value[16,17]
      value[1]: Number[18,20] value=1 integer value[18,20]
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-last-child(2n + 1) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-last-child(odd){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-last-child(2n+1){color:red}
```
