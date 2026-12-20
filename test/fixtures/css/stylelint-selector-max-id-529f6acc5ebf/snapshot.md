## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] at-keyword[7,13|8,13] whitespace[13,14] ident[14,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] hash[22,26|23,26]# whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[5,33]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    rules: AtRule[7,31] name="media" name[8,13] block[20,31]
      prelude[0]: Whitespace[13,14] value=" "
      prelude[1]: Ident[14,19] value="print"
      prelude[2]: Whitespace[19,20] value=" "
      rules: QualifiedRule[22,29] block[27,29]
        prelude[0]: Hash[22,26] value="bar" id name[23,26]
        prelude[1]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo {
  @media print {
    #bar {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
#foo { @media print { #bar {} } }
```
