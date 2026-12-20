## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,23|15,22] dimension[23,28|23,25|25,28]integer right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="transform" name[4,13] value[15,29]
      value: Function[15,29] name="ROTATEX" name[15,22]
        value: Dimension[23,28] name="deg" value=60 integer name[25,28] value[23,25]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotateX(60deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotateX(60deg)}
```

## prints {"mode":"copy"}: code

```
a { transform: ROTATEX(60deg); }
```
