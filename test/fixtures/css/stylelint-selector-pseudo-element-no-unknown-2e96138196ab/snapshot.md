## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] whitespace[4,5] delim[5,6] whitespace[6,7] delim[7,8] ident[8,11] colon[11,12] colon[12,13] ident[13,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[19,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value="\n"
    prelude[3]: Ident[3,4] value="b"
    prelude[4]: Whitespace[4,5] value=" "
    prelude[5]: Delim[5,6] value=">"
    prelude[6]: Whitespace[6,7] value=" "
    prelude[7]: Delim[7,8] value="."
    prelude[8]: Ident[8,11] value="foo"
    prelude[9]: Colon[11,12] value=":"
    prelude[10]: Colon[12,13] value=":"
    prelude[11]: Ident[13,18] value="error"
    prelude[12]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
b > .foo::error {
}

```

## prints {"mode":"copy"}: code

```
a,
b > .foo::error { }
```
