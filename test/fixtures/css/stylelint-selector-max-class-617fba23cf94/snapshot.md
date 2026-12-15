## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] delim[4,5] ident[5,7] whitespace[7,8] delim[8,9] ident[9,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Delim[4,5] value="."
    prelude[4]: Ident[5,7] value="cd"
    prelude[5]: Whitespace[7,8] value=" "
    prelude[6]: Delim[8,9] value="."
    prelude[7]: Ident[9,11] value="ef"
    prelude[8]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab .cd .ef {
}

```

## prints {"mode":"copy"}: code

```
.ab .cd .ef {}
```
