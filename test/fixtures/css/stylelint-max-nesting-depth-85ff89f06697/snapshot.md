## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,8] delim[8,9] ident[9,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,17] delim[17,18] ident[18,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,35] ident[35,42] colon[42,43] whitespace[43,44] number[44,47]number semicolon[47,48] whitespace[48,51] right-curly-bracket[51,52] whitespace[52,55] delim[55,56] ident[56,59] whitespace[59,60] left-curly-bracket[60,61] whitespace[61,65] ident[65,70] colon[70,71] whitespace[71,72] ident[72,75] semicolon[75,76] whitespace[76,79] right-curly-bracket[79,80] whitespace[80,82] right-curly-bracket[82,83] whitespace[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules: QualifiedRule[0,85] block[5,85]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[8,83] block[13,83]
      prelude[0]: Delim[8,9] value="."
      prelude[1]: Ident[9,12] value="baz"
      prelude[2]: Whitespace[12,13] value=" "
      rules[0]: QualifiedRule[17,52] block[30,52]
        prelude[0]: Delim[17,18] value="."
        prelude[1]: Ident[18,29] value="my-selector"
        prelude[2]: Whitespace[29,30] value=" "
        declarations: Declaration[35,47] name="opacity" name[35,42] value[44,47]
          value: Number[44,47] value=0.4 value[44,47]
      rules[1]: QualifiedRule[55,80] block[60,80]
        prelude[0]: Delim[55,56] value="."
        prelude[1]: Ident[56,59] value="bar"
        prelude[2]: Whitespace[59,60] value=" "
        declarations: Declaration[65,75] name="color" name[65,70] value[72,75]
          value: Ident[72,75] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo {
  .baz {
    .my-selector {
      opacity: 0.4;
    }
    .bar {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{.baz{.my-selector{opacity:.4}.bar{color:red}}}
```

## prints {"mode":"copy"}: code

```
.foo {
	.baz {
		.my-selector {
			opacity: 0.4;
		}
		.bar {
			color: red;
		}
	}
}
```
