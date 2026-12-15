## tokenizes: tokens

```
ident[0,2] delim[2,3] ident[3,7] delim[7,8] ident[8,22] comma[22,23] whitespace[23,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[26,29]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Delim[2,3] value="."
    prelude[2]: Ident[3,7] value="list"
    prelude[3]: Delim[7,8] value="."
    prelude[4]: Ident[8,22] value="list--modifier"
    prelude[5]: Comma[22,23] value=","
    prelude[6]: Whitespace[23,24] value=" "
    prelude[7]: Ident[24,25] value="a"
    prelude[8]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
ul.list.list--modifier,
a {
}

```

## prints {"mode":"copy"}: code

```
ul.list.list--modifier, a { }
```
