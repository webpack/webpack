## tokenizes: tokens

```
ident[0,3] hash[3,9|4,9]# comma[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[13,16]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Hash[3,9] value="thing" id name[4,9]
    prelude[2]: Comma[9,10] value=","
    prelude[3]: Whitespace[10,11] value=" "
    prelude[4]: Ident[11,12] value="a"
    prelude[5]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
div#thing,
a {
}

```

## prints {"mode":"copy"}: code

```
div#thing, a { }
```
