## tokenizes: tokens

```
hash[0,3|1,3]# left-square-bracket[3,4] ident[4,10] right-square-bracket[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[12,15]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: SimpleBlock[3,11] value="["
      value: Ident[4,10] value="target"
    prelude[2]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
#id[target] {
}

```

## prints {"mode":"copy"}: code

```
#id[target] { }
```
