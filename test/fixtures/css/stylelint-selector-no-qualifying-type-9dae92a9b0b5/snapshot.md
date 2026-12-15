## tokenizes: tokens

```
hash[0,3|1,3]# whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] delim[7,8] ident[8,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[4,22]
    prelude[0]: Hash[0,3] value="id" id name[1,3]
    prelude[1]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,20] block[18,20]
      prelude[0]: Delim[6,7] value="&"
      prelude[1]: Delim[7,8] value="."
      prelude[2]: Ident[8,17] value="class-two"
      prelude[3]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
#id {
  &.class-two {
  }
}

```

## prints {"mode":"copy"}: code

```
#id { &.class-two {} }
```
