## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] delim[4,5] ident[5,7] comma[7,8] whitespace[8,9] delim[9,10] ident[10,12] whitespace[12,13] delim[13,14] ident[14,16] whitespace[16,17] delim[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[21,23]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="cd"
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Delim[4,5] value="."
    prelude[4]: Ident[5,7] value="de"
    prelude[5]: Comma[7,8] value=","
    prelude[6]: Whitespace[8,9] value="\n"
    prelude[7]: Delim[9,10] value="."
    prelude[8]: Ident[10,12] value="cd"
    prelude[9]: Whitespace[12,13] value=" "
    prelude[10]: Delim[13,14] value="."
    prelude[11]: Ident[14,16] value="ef"
    prelude[12]: Whitespace[16,17] value=" "
    prelude[13]: Delim[17,18] value=">"
    prelude[14]: Whitespace[18,19] value=" "
    prelude[15]: Ident[19,20] value="b"
    prelude[16]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
.cd .de,
.cd .ef > b {
}

```

## prints {"mode":"copy"}: code

```
.cd .de,
.cd .ef > b {}
```
