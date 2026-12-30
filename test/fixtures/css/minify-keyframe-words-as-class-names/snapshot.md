## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,16] delim[16,17] ident[17,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,34] semicolon[34,35] whitespace[35,37] right-curly-bracket[37,38] whitespace[38,41] hash[41,46|42,46]# whitespace[46,47] left-curly-bracket[47,48] whitespace[48,51] ident[51,56] colon[56,57] whitespace[57,58] ident[58,61] semicolon[61,62] whitespace[62,64] right-curly-bracket[64,65] whitespace[65,68] ident[68,70] whitespace[70,71] left-curly-bracket[71,72] whitespace[72,75] ident[75,80] colon[80,81] whitespace[81,82] ident[82,85] semicolon[85,86] whitespace[86,88] right-curly-bracket[88,89] whitespace[89,90] right-curly-bracket[90,91] whitespace[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules: AtRule[0,91] name="keyframes" name[1,10] block[13,91]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    prelude[2]: Whitespace[12,13] value=" "
    rules[0]: QualifiedRule[16,38] block[20,38]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,19] value="To"
      prelude[2]: Whitespace[19,20] value=" "
      declarations: Declaration[24,34] name="color" name[24,29] value[31,34]
        value: Ident[31,34] value="red"
    rules[1]: QualifiedRule[41,65] block[47,65]
      prelude[0]: Hash[41,46] value="From" id name[42,46]
      prelude[1]: Whitespace[46,47] value=" "
      declarations: Declaration[51,61] name="color" name[51,56] value[58,61]
        value: Ident[58,61] value="red"
    rules[2]: QualifiedRule[68,89] block[71,89]
      prelude[0]: Ident[68,70] value="To"
      prelude[1]: Whitespace[70,71] value=" "
      declarations: Declaration[75,85] name="color" name[75,80] value[82,85]
        value: Ident[82,85] value="red"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  .to {
    color: red;
  }

  #From {
    color: red;
  }

  to {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{.to{color:red}#From{color:red}to{color:red}}
```

## prints {"mode":"copy"}: code

```
@keyframes k {
	.To {
		color: red;
	}

	#From {
		color: red;
	}

	To {
		color: red;
	}
}

```
