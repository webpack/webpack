## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] ident[8,11] hash[11,17|12,17]# whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Ident[8,11] value="div"
    prelude[5]: Hash[11,17] value="thing" id name[12,17]
    prelude[6]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a:hover div#thing {
}

```

## prints {"mode":"copy"}: code

```
a:hover div#thing { }
```
