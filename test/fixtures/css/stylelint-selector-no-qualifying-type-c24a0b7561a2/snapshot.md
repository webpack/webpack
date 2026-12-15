## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] ident[4,7] hash[7,13|8,13]# whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[14,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="+"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Ident[4,7] value="div"
    prelude[5]: Hash[7,13] value="thing" id name[8,13]
    prelude[6]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
a + div#thing {
}

```

## prints {"mode":"copy"}: code

```
a + div#thing { }
```
