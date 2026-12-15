## tokenizes: tokens

```
whitespace[0,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] whitespace[6,8] at-keyword[8,14|9,14] whitespace[14,15] ident[15,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,25] ident[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,31] right-curly-bracket[31,32] whitespace[32,34] at-keyword[34,40|35,40] whitespace[40,41] left-parenthesis[41,42] ident[42,51] colon[51,52] whitespace[52,53] dimension[53,58|53,56|56,58]integer right-parenthesis[58,59] whitespace[59,60] left-curly-bracket[60,61] whitespace[61,64] ident[64,65] whitespace[65,66] left-curly-bracket[66,67] right-curly-bracket[67,68] whitespace[68,70] right-curly-bracket[70,71] whitespace[71,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: QualifiedRule[2,6] block[4,6]
    prelude[0]: Ident[2,3] value="a"
    prelude[1]: Whitespace[3,4] value=" "
  rules[1]: AtRule[8,32] name="media" name[9,14] block[21,32]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,20] value="print"
    prelude[2]: Whitespace[20,21] value=" "
    rules: QualifiedRule[25,29] block[27,29]
      prelude[0]: Ident[25,26] value="b"
      prelude[1]: Whitespace[26,27] value=" "
  rules[2]: AtRule[34,71] name="media" name[35,40] block[60,71]
    prelude[0]: Whitespace[40,41] value=" "
    prelude[1]: SimpleBlock[41,59] value="("
      value[0]: Ident[42,51] value="min-width"
      value[1]: Colon[51,52] value=":"
      value[2]: Whitespace[52,53] value=" "
      value[3]: Dimension[53,58] name="px" value=900 integer name[56,58] value[53,56]
    prelude[2]: Whitespace[59,60] value=" "
    rules: QualifiedRule[64,68] block[66,68]
      prelude[0]: Ident[64,65] value="c"
      prelude[1]: Whitespace[65,66] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
@media print {
  b {
  }
}
@media (min-width: 900px) {
  c {
  }
}

```

## prints {"mode":"copy"}: code

```

	a {}
	@media print {
		b {}
	}
	@media (min-width: 900px) {
		c {}
	}
	
```
