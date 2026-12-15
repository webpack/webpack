## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] at-keyword[7,13|8,13] whitespace[13,14] ident[14,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] hash[22,26|23,26]# whitespace[26,27] hash[27,31|28,31]# whitespace[31,32] hash[32,36|33,36]# whitespace[36,37] left-curly-bracket[37,38] right-curly-bracket[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[5,43]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: AtRule[7,41] name="media" name[8,13] block[20,41]
      prelude[0]: Whitespace[13,14] value=" "
      prelude[1]: Ident[14,19] value="print"
      prelude[2]: Whitespace[19,20] value=" "
      rules: QualifiedRule[22,39] block[37,39]
        prelude[0]: Hash[22,26] value="bar" id name[23,26]
        prelude[1]: Whitespace[26,27] value=" "
        prelude[2]: Hash[27,31] value="baz" id name[28,31]
        prelude[3]: Whitespace[31,32] value=" "
        prelude[4]: Hash[32,36] value="foo" id name[33,36]
        prelude[5]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  @media print {
    #bar #baz #foo {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { @media print { #bar #baz #foo {} } }
```
