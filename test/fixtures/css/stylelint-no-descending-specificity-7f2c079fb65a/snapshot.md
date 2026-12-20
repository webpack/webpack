## tokenizes: tokens

```
delim[0,1] ident[1,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,15] delim[15,16] colon[16,17] function[17,23|17,22] colon[23,24] function[24,28|24,27] delim[28,29] ident[29,34] comma[34,35] whitespace[35,36] delim[36,37] ident[37,42] right-parenthesis[42,43] right-parenthesis[43,44] comma[44,45] whitespace[45,47] delim[47,48] ident[48,53] whitespace[53,54] left-curly-bracket[54,55] whitespace[55,58] delim[58,59] ident[59,67] whitespace[67,68] left-curly-bracket[68,69] whitespace[69,73] ident[73,78] colon[78,79] whitespace[79,80] ident[80,83] semicolon[83,84] whitespace[84,87] right-curly-bracket[87,88] whitespace[88,90] right-curly-bracket[90,91] whitespace[91,92] right-curly-bracket[92,93] end=93
```

## parses: tree

```
Stylesheet[0,93]
  rules: QualifiedRule[0,93] block[12,93]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,11] value="tng-button"
    prelude[2]: Whitespace[11,12] value=" "
    rules: QualifiedRule[15,91] block[54,91]
      prelude[0]: Delim[15,16] value="&"
      prelude[1]: Colon[16,17] value=":"
      prelude[2]: Function[17,44] name="where" name[17,22]
        value[0]: Colon[23,24] value=":"
        value[1]: Function[24,43] name="not" name[24,27]
          value[0]: Delim[28,29] value="."
          value[1]: Ident[29,34] value="is-md"
          value[2]: Comma[34,35] value=","
          value[3]: Whitespace[35,36] value=" "
          value[4]: Delim[36,37] value="."
          value[5]: Ident[37,42] value="is-lg"
      prelude[3]: Comma[44,45] value=","
      prelude[4]: Whitespace[45,47] value="\n\t"
      prelude[5]: Delim[47,48] value="."
      prelude[6]: Ident[48,53] value="is-sm"
      prelude[7]: Whitespace[53,54] value=" "
      rules: QualifiedRule[58,88] block[68,88]
        prelude[0]: Delim[58,59] value="."
        prelude[1]: Ident[59,67] value="tng-icon"
        prelude[2]: Whitespace[67,68] value=" "
        declarations: Declaration[73,83] name="color" name[73,78] value[80,83]
          value: Ident[80,83] value="red"
```

## prints {"mode":"beautify"}: code

```
.tng-button {
  &:where(:not(.is-md, .is-lg)),
  .is-sm {
    .tng-icon {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.tng-button{&:where(:not(.is-md,.is-lg)),.is-sm{.tng-icon{color:red}}}
```

## prints {"mode":"copy"}: code

```
.tng-button {
	&:where(:not(.is-md, .is-lg)),
	.is-sm {
		.tng-icon {
			color: red;
		}
	}
}
```
