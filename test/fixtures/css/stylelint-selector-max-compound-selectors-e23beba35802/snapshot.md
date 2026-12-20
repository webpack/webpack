## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] delim[4,5] ident[5,7] comma[7,8] whitespace[8,9] delim[9,10] ident[10,12] whitespace[12,13] delim[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="cd"
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Delim[4,5] value="."
    prelude[4]: Ident[5,7] value="de"
    prelude[5]: Comma[7,8] value=","
    prelude[6]: Whitespace[8,9] value="\n"
    prelude[7]: Delim[9,10] value="."
    prelude[8]: Ident[10,12] value="ef"
    prelude[9]: Whitespace[12,13] value=" "
    prelude[10]: Delim[13,14] value=">"
    prelude[11]: Whitespace[14,15] value=" "
    prelude[12]: Ident[15,16] value="b"
    prelude[13]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
.cd .de,
.ef > b {
}

```

## prints {"mode":"copy"}: code

```
.cd .de,
.ef > b {}
```
