## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,18] comment[18,33|20,31|18,20]/* whitespace[33,35] ident[35,39] comma[39,40] whitespace[40,41] comment[41,56|43,54|41,43]/* whitespace[56,58] ident[58,62] comma[62,63] whitespace[63,65] comment[65,80|67,78|65,67]/* whitespace[80,82] ident[82,86] whitespace[86,88] left-curly-bracket[88,89] right-curly-bracket[89,90] whitespace[90,91] right-curly-bracket[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules: AtRule[0,92] name="keyframes" name[1,10] block[15,92]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[35,90] block[88,90]
      prelude[0]: Ident[35,39] value="from"
      prelude[1]: Comma[39,40] value=","
      prelude[2]: Whitespace[40,41] value=" "
      prelude[3]: Whitespace[56,58] value="\n\t"
      prelude[4]: Ident[58,62] value="from"
      prelude[5]: Comma[62,63] value=","
      prelude[6]: Whitespace[63,65] value="\n\t"
      prelude[7]: Whitespace[80,82] value="\n\t"
      prelude[8]: Ident[82,86] value="from"
      prelude[9]: Whitespace[86,88] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  /* a comment */
  from, /* a comment */
  from,
  /* a comment */
  from {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo {
	/* a comment */
	from, /* a comment */
	from,
	/* a comment */
	from
	{}
}
```
