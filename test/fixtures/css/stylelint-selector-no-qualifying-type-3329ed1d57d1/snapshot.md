## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,7] right-square-bracket[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] delim[11,12] hash[12,15|13,15]# whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: SimpleBlock[0,8] value="["
      value: Ident[1,7] value="target"
    prelude[1]: Whitespace[8,9] value=" "
    rules: QualifiedRule[11,18] block[16,18]
      prelude[0]: Delim[11,12] value="&"
      prelude[1]: Hash[12,15] value="id" id name[13,15]
      prelude[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
[target] {
  &#id {
  }
}

```

## prints {"mode":"copy"}: code

```
[target] { &#id {} }
```
