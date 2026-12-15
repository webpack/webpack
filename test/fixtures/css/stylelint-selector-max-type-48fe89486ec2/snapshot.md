## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] delim[5,6] whitespace[6,7] ident[7,10] comma[10,11] whitespace[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Hash[0,4] value="bar" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    prelude[2]: Delim[5,6] value=">"
    prelude[3]: Whitespace[6,7] value=" "
    prelude[4]: Ident[7,10] value="div"
    prelude[5]: Comma[10,11] value=","
    prelude[6]: Whitespace[11,12] value=" "
    prelude[7]: Ident[12,15] value="div"
    prelude[8]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
#bar > div,
div {
}

```

## prints {"mode":"copy"}: code

```
#bar > div, div {}
```
