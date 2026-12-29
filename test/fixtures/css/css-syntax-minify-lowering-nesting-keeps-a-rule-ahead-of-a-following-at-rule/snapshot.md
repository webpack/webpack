## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,6] delim[6,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,26] at-keyword[26,32|27,32] whitespace[32,33] left-parenthesis[33,34] ident[34,43] colon[43,44] whitespace[44,45] dimension[45,50|45,48|48,50]integer right-parenthesis[50,51] whitespace[51,52] left-curly-bracket[52,53] whitespace[53,56] delim[56,57] ident[57,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,61] ident[61,66] colon[66,67] whitespace[67,68] ident[68,72] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] whitespace[75,77] right-curly-bracket[77,78] whitespace[78,79] right-curly-bracket[79,80] whitespace[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: QualifiedRule[0,80] block[3,80]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    rules[0]: QualifiedRule[6,24] block[9,24]
      prelude[0]: Delim[6,7] value="."
      prelude[1]: Ident[7,8] value="r"
      prelude[2]: Whitespace[8,9] value=" "
      declarations: Declaration[11,21] name="color" name[11,16] value[18,21]
        value: Ident[18,21] value="red"
    rules[1]: AtRule[26,78] name="media" name[27,32] block[52,78]
      prelude[0]: Whitespace[32,33] value=" "
      prelude[1]: SimpleBlock[33,51] value="("
        value[0]: Ident[34,43] value="min-width"
        value[1]: Colon[43,44] value=":"
        value[2]: Whitespace[44,45] value=" "
        value[3]: Dimension[45,50] name="px" value=100 integer name[48,50] value[45,48]
      prelude[2]: Whitespace[51,52] value=" "
      rules: QualifiedRule[56,75] block[59,75]
        prelude[0]: Delim[56,57] value="."
        prelude[1]: Ident[57,58] value="r"
        prelude[2]: Whitespace[58,59] value=" "
        declarations: Declaration[61,72] name="color" name[61,66] value[68,72]
          value: Ident[68,72] value="blue"
```

## prints {"mode":"beautify"}: code

```
.a {
  .r {
    color: red;
  }
  @media (min-width: 100px) {
    .r {
      color: blue;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.a{.r{color:red}@media (width>=100px){.r{color:blue}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
.a{.r{color:red}@media (min-width:100px){.r{color:blue}}}
```

## prints {"mode":"copy"}: code

```
.a {
	.r { color: red; }
	@media (min-width: 100px) {
		.r { color: blue; }
	}
}

```
