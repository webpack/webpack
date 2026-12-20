## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,25|15,24] dimension[25,28|25,26|26,28]integer right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="transform" name[4,13] value[15,29]
      value: Function[15,29] name="translate" name[15,24]
        value: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(1px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(1px)}
```

## prints {"mode":"copy"}: code

```
a { transform: translate(1px); }
```
