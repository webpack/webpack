## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] delim[7,8] ident[8,14] whitespace[14,15] left-curly-bracket[15,16] delim[16,17] delim[17,18] ident[18,24] whitespace[24,25] left-curly-bracket[25,26] hash[26,30|27,30]# whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[15,35]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="thing"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Delim[7,8] value="."
    prelude[4]: Ident[8,14] value="thing2"
    prelude[5]: Whitespace[14,15] value=" "
    rules: QualifiedRule[16,34] block[25,34]
      prelude[0]: Delim[16,17] value="&"
      prelude[1]: Delim[17,18] value="."
      prelude[2]: Ident[18,24] value="nested"
      prelude[3]: Whitespace[24,25] value=" "
      rules: QualifiedRule[26,33] block[31,33]
        prelude[0]: Hash[26,30] value="pop" id name[27,30]
        prelude[1]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
.thing .thing2 {
  &.nested {
    #pop {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.thing .thing2 {&.nested {#pop {}}}
```
