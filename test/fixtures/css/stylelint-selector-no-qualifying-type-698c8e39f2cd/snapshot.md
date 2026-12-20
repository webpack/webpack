## tokenizes: tokens

```
ident[0,3] left-square-bracket[3,4] ident[4,10] right-square-bracket[10,11] hash[11,17|12,17]# whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: SimpleBlock[3,11] value="["
      value: Ident[4,10] value="target"
    prelude[2]: Hash[11,17] value="thing" id name[12,17]
    prelude[3]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
div[target]#thing {
}

```

## prints {"mode":"copy"}: code

```
div[target]#thing { }
```
