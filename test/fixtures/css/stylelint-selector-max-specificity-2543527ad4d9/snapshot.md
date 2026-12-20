## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] hash[7,11|8,11]# comma[11,12] whitespace[12,13] ident[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,18] block[5,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="bar"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,17] block[15,17]
      prelude[0]: Hash[7,11] value="foo" id name[8,11]
      prelude[1]: Comma[11,12] value=","
      prelude[2]: Whitespace[12,13] value=" "
      prelude[3]: Ident[13,14] value="a"
      prelude[4]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
.bar {
  #foo,
  a {
  }
}

```

## prints {"mode":"copy"}: code

```
.bar { #foo, a {}} 
```
