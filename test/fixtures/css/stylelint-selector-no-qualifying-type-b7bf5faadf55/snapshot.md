## tokenizes: tokens

```
hash[0,3|1,3]# whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] left-square-bracket[7,8] ident[8,17] right-square-bracket[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[4,23]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,21] block[19,21]
      prelude[0]: Delim[6,7] value="&"
      prelude[1]: SimpleBlock[7,18] value="["
        value: Ident[8,17] value="attribute"
      prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
#id {
  &[attribute] {
  }
}

```

## prints {"mode":"copy"}: code

```
#id { &[attribute] {} }
```
