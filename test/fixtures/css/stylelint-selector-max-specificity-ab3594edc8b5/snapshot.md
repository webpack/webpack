## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] hash[5,7|6,7]# whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] hash[10,12|11,12]# whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[3,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    rules: QualifiedRule[5,17] block[8,17]
      prelude[0]: Hash[5,7] value="b" id name[6,7]
      prelude[1]: Whitespace[7,8] value=" "
      rules: QualifiedRule[10,15] block[13,15]
        prelude[0]: Hash[10,12] value="c" id name[11,12]
        prelude[1]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
.a {
  #b {
    #c {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.a { #b { #c {} } }
```
