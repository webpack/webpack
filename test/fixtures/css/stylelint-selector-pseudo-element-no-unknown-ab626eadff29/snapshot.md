## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] whitespace[4,5] delim[5,6] whitespace[6,7] delim[7,8] ident[8,11] colon[11,12] colon[12,13] ident[13,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[20,23]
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
    prelude[11]: Ident[13,19] value="before"
    prelude[12]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
b > .foo::before {
}

```

## prints {"mode":"copy"}: code

```
a,
b > .foo::before { }
```
