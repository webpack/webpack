## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] delim[5,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Hash[0,4] value="bar" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Delim[5,6] value=">"
    prelude[3]: Whitespace[6,7] value=" "
    prelude[4]: Ident[7,10] value="div"
    prelude[5]: Whitespace[10,11] value=" "
    prelude[6]: Ident[11,14] value="foo"
    prelude[7]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
#bar > div foo {
}

```

## prints {"mode":"copy"}: code

```
#bar > div foo {}
```
