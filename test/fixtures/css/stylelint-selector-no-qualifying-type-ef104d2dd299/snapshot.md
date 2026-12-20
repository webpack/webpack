## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,6] hash[6,12|7,12]# whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[13,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[3,6] value="div"
    prelude[4]: Hash[6,12] value="thing" id name[7,12]
    prelude[5]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
div#thing {
}

```

## prints {"mode":"copy"}: code

```
a, div#thing { }
```
