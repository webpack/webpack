## tokenizes: tokens

```
hash[0,4|1,4]# comma[4,5] whitespace[5,6] delim[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[11,18]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Comma[4,5] value=","
    prelude[2]: Whitespace[5,6] value=" "
    prelude[3]: Delim[6,7] value="."
    prelude[4]: Ident[7,10] value="bar"
    prelude[5]: Whitespace[10,11] value=" "
    rules: QualifiedRule[13,17] block[15,17]
      prelude[0]: Ident[13,14] value="a"
      prelude[1]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo,
.bar {
  a {
  }
}

```

## prints {"mode":"copy"}: code

```
#foo, .bar { a {}}
```
