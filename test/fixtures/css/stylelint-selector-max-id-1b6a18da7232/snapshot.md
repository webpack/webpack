## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] hash[15,19|16,19]# whitespace[19,20] hash[20,24|21,24]# whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="media" name[1,6] block[13,29]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,27] block[25,27]
      prelude[0]: Hash[15,19] value="foo" id name[16,19]
      prelude[1]: Whitespace[19,20] value=" "
      prelude[2]: Hash[20,24] value="bar" id name[21,24]
      prelude[3]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print {
  #foo #bar {
  }
}

```

## prints {"mode":"copy"}: code

```
@media print { #foo #bar {} }
```
