## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] hash[9,12|10,12]# whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[6,17]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,5] value="a"
    prelude[3]: Whitespace[5,6] value=" "
    rules: QualifiedRule[8,15] block[13,15]
      prelude[0]: Delim[8,9] value="&"
      prelude[1]: Hash[9,12] value="id" id name[10,12]
      prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
div a {
  &#id {
  }
}

```

## prints {"mode":"copy"}: code

```
div a { &#id {} }
```
