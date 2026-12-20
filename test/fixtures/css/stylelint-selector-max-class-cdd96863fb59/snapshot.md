## tokenizes: tokens

```
delim[0,1] ident[1,3] comma[3,4] whitespace[4,6] delim[6,7] ident[7,9] delim[9,10] ident[10,12] delim[12,13] ident[13,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Comma[3,4] value=","
    prelude[3]: Whitespace[4,6] value=" \n"
    prelude[4]: Delim[6,7] value="."
    prelude[5]: Ident[7,9] value="cd"
    prelude[6]: Delim[9,10] value="."
    prelude[7]: Ident[10,12] value="ef"
    prelude[8]: Delim[12,13] value="."
    prelude[9]: Ident[13,15] value="gh"
    prelude[10]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab,
.cd.ef.gh {
}

```

## prints {"mode":"copy"}: code

```
.ab, 
.cd.ef.gh {}
```
