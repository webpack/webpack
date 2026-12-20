## tokenizes: tokens

```
delim[0,1] ident[1,2] comma[2,3] whitespace[3,4] delim[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] whitespace[9,10] delim[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules[0]: QualifiedRule[0,9] block[7,9]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Comma[2,3] value=","
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Delim[4,5] value="."
    prelude[5]: Ident[5,6] value="a"
    prelude[6]: Whitespace[6,7] value=" "
  rules[1]: QualifiedRule[10,15] block[13,15]
    prelude[0]: Delim[10,11] value="."
    prelude[1]: Ident[11,12] value="a"
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
.a,
.a {
}
.a {
}

```

## prints {"mode":"copy"}: code

```
.a, .a {} .a {}
```
