## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,8] comment[8,23|10,21|8,10]/* whitespace[23,25] delim[25,26] ident[26,29] comma[29,30] whitespace[30,31] comment[31,46|33,44|31,33]/* whitespace[46,48] delim[48,49] ident[49,52] comma[52,53] whitespace[53,55] comment[55,70|57,68|55,57]/* whitespace[70,72] delim[72,73] ident[73,76] whitespace[76,78] left-curly-bracket[78,79] right-curly-bracket[79,80] whitespace[80,81] right-curly-bracket[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules: QualifiedRule[0,82] block[5,82]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[25,80] block[78,80]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,29] value="bar"
      prelude[2]: Comma[29,30] value=","
      prelude[3]: Whitespace[30,31] value=" "
      prelude[4]: Whitespace[46,48] value="\n\t"
      prelude[5]: Delim[48,49] value="."
      prelude[6]: Ident[49,52] value="bar"
      prelude[7]: Comma[52,53] value=","
      prelude[8]: Whitespace[53,55] value="\n\t"
      prelude[9]: Whitespace[70,72] value="\n\t"
      prelude[10]: Delim[72,73] value="."
      prelude[11]: Ident[73,76] value="bar"
      prelude[12]: Whitespace[76,78] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
.foo {
  /* a comment */
  .bar, /* a comment */
  .bar,
  /* a comment */
  .bar {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo {
	/* a comment */
	.bar, /* a comment */
	.bar,
	/* a comment */
	.bar
	{}
}
```
