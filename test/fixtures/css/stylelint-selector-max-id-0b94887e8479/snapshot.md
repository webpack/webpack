## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] hash[7,11|8,11]# whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="bar"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value=">"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Hash[7,11] value="foo" id name[8,11]
    prelude[6]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
.bar > #foo {
}

```

## prints {"mode":"copy"}: code

```
.bar > #foo {}
```
