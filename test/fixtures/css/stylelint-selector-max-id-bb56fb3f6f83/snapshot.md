## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] hash[7,11|8,11]# whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] delim[14,15] ident[15,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[5,26]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,24] block[12,24]
      prelude[0]: Hash[7,11] value="baz" id name[8,11]
      prelude[1]: Whitespace[11,12] value=" "
      rules: QualifiedRule[14,22] block[20,22]
        prelude[0]: Delim[14,15] value="."
        prelude[1]: Ident[15,19] value="quux"
        prelude[2]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo {
  #baz {
    .quux {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
#foo { #baz { .quux {} } }
```
