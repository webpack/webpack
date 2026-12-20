## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] at-keyword[7,13|8,13] whitespace[13,14] ident[14,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] hash[22,26|23,26]# whitespace[26,27] hash[27,31|28,31]# whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[5,38]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: AtRule[7,36] name="media" name[8,13] block[20,36]
      prelude[0]: Whitespace[13,14] value=" "
      prelude[1]: Ident[14,19] value="print"
      prelude[2]: Whitespace[19,20] value=" "
      rules: QualifiedRule[22,34] block[32,34]
        prelude[0]: Hash[22,26] value="bar" id name[23,26]
        prelude[1]: Whitespace[26,27] value=" "
        prelude[2]: Hash[27,31] value="baz" id name[28,31]
        prelude[3]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  @media print {
    #bar #baz {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { @media print { #bar #baz {} } }
```
