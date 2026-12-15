## tokenizes: tokens

```
delim[0,1] ident[1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,14] ident[14,27] colon[27,28] whitespace[28,31] string[31,38|32,37] whitespace[38,41] string[41,48|42,47] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[11,51]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,10] value="test-grid"
    prelude[2]: Whitespace[10,11] value=" "
    declarations: Declaration[14,48] name="grid-template" name[14,27] value[31,48]
      value[0]: String[31,38] value="a a a" value[32,37]
      value[1]: Whitespace[38,41] value="\n\t\t"
      value[2]: String[41,48] value="b b\tb" value[42,47]
```

## prints {"mode":"beautify"}: code

```
.test-grid {
  grid-template:
    "a a a"
    "b b	b";
}

```

## prints {"mode":"minify"}: code

```
.test-grid{grid-template:"a a a""b b	b"}
```

## prints {"mode":"copy"}: code

```
.test-grid {
	grid-template:
		"a a a"
		"b b	b";
}
```
