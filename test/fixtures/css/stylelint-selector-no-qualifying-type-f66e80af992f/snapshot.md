## tokenizes: tokens

```
ident[0,3] hash[3,9|4,9]# whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[12,15]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Hash[3,9] value="thing" id name[4,9]
    prelude[2]: Whitespace[9,10] value=" "
    prelude[3]: Ident[10,11] value="a"
    prelude[4]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
div#thing a {
}

```

## prints {"mode":"copy"}: code

```
div#thing a { }
```
