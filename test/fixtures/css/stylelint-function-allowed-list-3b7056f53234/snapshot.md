## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,22|15,21] dimension[22,26|22,23|23,26]integer right-parenthesis[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="transform" name[4,13] value[15,27]
      value: Function[15,27] name="rotate" name[15,21]
        value: Dimension[22,26] name="deg" value=7 integer name[23,26] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate(7deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(7deg)}
```

## prints {"mode":"copy"}: code

```
a { transform: rotate(7deg) }
```
