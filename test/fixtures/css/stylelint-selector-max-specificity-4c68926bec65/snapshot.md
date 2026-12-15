## tokenizes: tokens

```
hash[0,4|1,4]# comma[4,5] whitespace[5,6] delim[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] delim[13,14] whitespace[14,15] delim[15,16] ident[16,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[11,24]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Comma[4,5] value=","
    prelude[2]: Whitespace[5,6] value=" "
    prelude[3]: Delim[6,7] value="."
    prelude[4]: Ident[7,10] value="bar"
    prelude[5]: Whitespace[10,11] value=" "
    rules: QualifiedRule[13,22] block[20,22]
      prelude[0]: Delim[13,14] value="&"
      prelude[1]: Whitespace[14,15] value=" "
      prelude[2]: Delim[15,16] value="."
      prelude[3]: Ident[16,19] value="baz"
      prelude[4]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo,
.bar {
  & .baz {
  }
}

```

## prints {"mode":"copy"}: code

```
#foo, .bar { & .baz {} }
```
