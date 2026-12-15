## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] hash[5,8|6,8]# whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[2,13]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,11] block[9,11]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Hash[5,8] value="id" id name[6,8]
      prelude[2]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  &#id {
  }
}

```

## prints {"mode":"copy"}: code

```
a { &#id {} }
```
