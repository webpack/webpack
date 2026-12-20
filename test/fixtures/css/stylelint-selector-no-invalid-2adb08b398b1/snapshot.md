## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,8] whitespace[8,9] delim[9,10] ident[10,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,8] value="after"
    prelude[4]: Whitespace[8,9] value=" "
    prelude[5]: Delim[9,10] value="."
    prelude[6]: Ident[10,13] value="foo"
    prelude[7]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
a::after .foo {
}

```

## prints {"mode":"copy"}: code

```
a::after .foo {}
```
