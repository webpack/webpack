## tokenizes: tokens

```
ident[0,3] colon[3,4] ident[4,9] hash[9,15|10,15]# whitespace[15,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Ident[4,9] value="hover"
    prelude[3]: Hash[9,15] value="thing" id name[10,15]
    prelude[4]: Whitespace[15,16] value=" "
    prelude[5]: Ident[16,17] value="a"
    prelude[6]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
div:hover#thing a {
}

```

## prints {"mode":"copy"}: code

```
div:hover#thing a { }
```
