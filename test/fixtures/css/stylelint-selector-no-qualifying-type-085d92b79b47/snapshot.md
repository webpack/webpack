## tokenizes: tokens

```
ident[0,3] left-square-bracket[3,4] ident[4,10] delim[10,11] ident[11,17] right-square-bracket[17,18] hash[18,24|19,24]# whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[25,28]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: SimpleBlock[3,18] value="["
      value[0]: Ident[4,10] value="target"
      value[1]: Delim[10,11] value="="
      value[2]: Ident[11,17] value="_blank"
    prelude[2]: Hash[18,24] value="thing" id name[19,24]
    prelude[3]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
div[target="_blank"]#thing {
}

```

## prints {"mode":"copy"}: code

```
div[target=_blank]#thing { }
```
