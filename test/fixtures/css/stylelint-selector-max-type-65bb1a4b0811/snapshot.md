## tokenizes: tokens

```
ident[0,3] whitespace[3,4] delim[4,5] whitespace[5,6] hash[6,10|7,10]# whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Delim[4,5] value=">"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Hash[6,10] value="foo" id name[7,10]
    prelude[5]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
div > #foo {
}

```

## prints {"mode":"copy"}: code

```
div > #foo {}
```
