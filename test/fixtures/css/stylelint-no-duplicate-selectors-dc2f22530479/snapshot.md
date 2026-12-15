## tokenizes: tokens

```
delim[0,1] ident[1,2] comma[2,3] whitespace[3,4] delim[4,5] ident[5,6] comma[6,7] whitespace[7,8] delim[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Comma[2,3] value=","
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Delim[4,5] value="."
    prelude[5]: Ident[5,6] value="a"
    prelude[6]: Comma[6,7] value=","
    prelude[7]: Whitespace[7,8] value=" "
    prelude[8]: Delim[8,9] value="."
    prelude[9]: Ident[9,10] value="a"
    prelude[10]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
.a,
.a,
.a {
}

```

## prints {"mode":"copy"}: code

```
.a, .a, .a {}
```
