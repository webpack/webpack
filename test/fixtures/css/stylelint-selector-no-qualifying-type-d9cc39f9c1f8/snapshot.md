## tokenizes: tokens

```
ident[0,3] hash[3,9|4,9]# whitespace[9,10] delim[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[14,17]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Hash[3,9] value="thing" id name[4,9]
    prelude[2]: Whitespace[9,10] value=" "
    prelude[3]: Delim[10,11] value=">"
    prelude[4]: Whitespace[11,12] value=" "
    prelude[5]: Ident[12,13] value="a"
    prelude[6]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
div#thing > a {
}

```

## prints {"mode":"copy"}: code

```
div#thing > a { }
```
