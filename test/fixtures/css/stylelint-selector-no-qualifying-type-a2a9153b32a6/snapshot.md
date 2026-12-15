## tokenizes: tokens

```
ident[0,3] hash[3,9|4,9]# colon[9,10] colon[10,11] ident[11,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Hash[3,9] value="thing" id name[4,9]
    prelude[2]: Colon[9,10] value=":"
    prelude[3]: Colon[10,11] value=":"
    prelude[4]: Ident[11,17] value="before"
    prelude[5]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
div#thing::before {
}

```

## prints {"mode":"copy"}: code

```
div#thing::before { }
```
