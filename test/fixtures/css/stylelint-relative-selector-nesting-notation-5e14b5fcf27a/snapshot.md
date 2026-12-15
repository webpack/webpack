## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,6] delim[6,7] whitespace[7,8] delim[8,9] ident[9,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,17] delim[17,18] whitespace[18,19] delim[19,20] whitespace[20,21] hash[21,25|22,25]# whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] whitespace[28,30] right-curly-bracket[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[3,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    rules: QualifiedRule[6,31] block[13,31]
      prelude[0]: Delim[6,7] value="&"
      prelude[1]: Whitespace[7,8] value=" "
      prelude[2]: Delim[8,9] value="."
      prelude[3]: Ident[9,12] value="foo"
      prelude[4]: Whitespace[12,13] value=" "
      rules: QualifiedRule[17,28] block[26,28]
        prelude[0]: Delim[17,18] value="&"
        prelude[1]: Whitespace[18,19] value=" "
        prelude[2]: Delim[19,20] value=">"
        prelude[3]: Whitespace[20,21] value=" "
        prelude[4]: Hash[21,25] value="bar" id name[22,25]
        prelude[5]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
.a {
  & .foo {
    & > #bar {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.a {
	& .foo {
		& > #bar {}
	}
}
```
