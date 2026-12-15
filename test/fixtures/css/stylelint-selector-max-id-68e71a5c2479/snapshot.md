## tokenizes: tokens

```
hash[0,4|1,4]# whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] hash[7,11|8,11]# whitespace[11,12] delim[12,13] whitespace[13,14] delim[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[5,20]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,18] block[16,18]
      prelude[0]: Hash[7,11] value="bar" id name[8,11]
      prelude[1]: Whitespace[11,12] value=" "
      prelude[2]: Delim[12,13] value=">"
      prelude[3]: Whitespace[13,14] value=" "
      prelude[4]: Delim[14,15] value="&"
      prelude[5]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo {
  #bar > & {
  }
}

```

## prints {"mode":"copy"}: code

```
#foo { #bar > & {} }
```
