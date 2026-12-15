## tokenizes: tokens

```
hash[0,4|1,4]# comma[4,5] whitespace[5,6] hash[6,10|7,10]# whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] delim[13,14] whitespace[14,15] delim[15,16] whitespace[16,17] hash[17,21|18,21]# whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[11,26]
    prelude[0]: Hash[0,4] value="foo" id name[1,4]
    prelude[1]: Comma[4,5] value=","
    prelude[2]: Whitespace[5,6] value=" "
    prelude[3]: Hash[6,10] value="bar" id name[7,10]
    prelude[4]: Whitespace[10,11] value=" "
    rules: QualifiedRule[13,24] block[22,24]
      prelude[0]: Delim[13,14] value="&"
      prelude[1]: Whitespace[14,15] value=" "
      prelude[2]: Delim[15,16] value=">"
      prelude[3]: Whitespace[16,17] value=" "
      prelude[4]: Hash[17,21] value="foo" id name[18,21]
      prelude[5]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
#foo,
#bar {
  & > #foo {
  }
}

```

## prints {"mode":"copy"}: code

```
#foo, #bar { & > #foo {} }
```
