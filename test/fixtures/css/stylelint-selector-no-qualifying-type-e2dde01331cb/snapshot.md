## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,5] hash[5,11|6,11]# whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[12,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,5] value="div"
    prelude[3]: Hash[5,11] value="thing" id name[6,11]
    prelude[4]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
a div#thing {
}

```

## prints {"mode":"copy"}: code

```
a div#thing { }
```
