## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] delim[4,5] ident[5,7] whitespace[7,8] ident[8,11] whitespace[11,12] ident[12,16] whitespace[16,17] ident[17,18] whitespace[18,19] delim[19,20] whitespace[20,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="cd"
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Delim[4,5] value="."
    prelude[4]: Ident[5,7] value="de"
    prelude[5]: Whitespace[7,8] value=" "
    prelude[6]: Ident[8,11] value="div"
    prelude[7]: Whitespace[11,12] value=" "
    prelude[8]: Ident[12,16] value="span"
    prelude[9]: Whitespace[16,17] value=" "
    prelude[10]: Ident[17,18] value="a"
    prelude[11]: Whitespace[18,19] value=" "
    prelude[12]: Delim[19,20] value=">"
    prelude[13]: Whitespace[20,21] value=" "
    prelude[14]: Ident[21,22] value="b"
    prelude[15]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
.cd .de div span a > b {
}

```

## prints {"mode":"copy"}: code

```
.cd .de div span a > b {}
```
