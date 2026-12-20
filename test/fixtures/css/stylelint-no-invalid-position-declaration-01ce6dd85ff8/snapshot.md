## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,9] ident[9,13] colon[13,14] whitespace[14,15] dimension[15,19|15,17|17,19]integer semicolon[19,20] whitespace[20,22] at-keyword[22,32|23,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,37] ident[37,44] colon[44,45] whitespace[45,46] string[46,51|47,50] semicolon[51,52] whitespace[52,54] right-curly-bracket[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="page" name[1,5] block[6,57]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[9,19] name="size" name[9,13] value[15,19]
      value: Dimension[15,19] name="in" value=11 integer name[17,19] value[15,17]
    rules: AtRule[22,55] name="top-right" name[23,32] block[33,55]
      prelude: Whitespace[32,33] value=" "
      declarations: Declaration[37,51] name="content" name[37,44] value[46,51]
        value: String[46,51] value="foo" value[47,50]
```

## prints {"mode":"beautify"}: code

```
@page {
  size: 11in;
  @top-right {
    content: "foo";
  }
}

```

## prints {"mode":"minify"}: code

```
@page{size:11in;@top-right{content:"foo"}}
```

## prints {"mode":"copy"}: code

```
@page {
	size: 11in;
	@top-right {
		content: "foo";
	}
}
```
