## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,22|15,21] dimension[22,27|22,24|24,27]integer right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="transform" name[4,13] value[15,28]
      value: Function[15,28] name="rotate" name[15,21]
        value: Dimension[22,27] name="deg" value=90 integer name[24,27] value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate(90deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(90deg)}
```

## prints {"mode":"copy"}: code

```
a { transform: rotate(90deg); }
```
