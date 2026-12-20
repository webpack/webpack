## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,8] comment[8,65|10,63|8,10]/* whitespace[65,67] delim[67,68] ident[68,71] comma[71,72] whitespace[72,73] comment[73,130|75,128|73,75]/* whitespace[130,132] delim[132,133] ident[133,136] comma[136,137] whitespace[137,139] comment[139,196|141,194|139,141]/* whitespace[196,198] delim[198,199] ident[199,202] whitespace[202,204] left-curly-bracket[204,205] right-curly-bracket[205,206] whitespace[206,207] right-curly-bracket[207,208] end=208
```

## parses: tree

```
Stylesheet[0,208]
  rules: QualifiedRule[0,208] block[5,208]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[67,206] block[204,206]
      prelude[0]: Delim[67,68] value="."
      prelude[1]: Ident[68,71] value="bar"
      prelude[2]: Comma[71,72] value=","
      prelude[3]: Whitespace[72,73] value=" "
      prelude[4]: Whitespace[130,132] value="\n\t"
      prelude[5]: Delim[132,133] value="."
      prelude[6]: Ident[133,136] value="bar"
      prelude[7]: Comma[136,137] value=","
      prelude[8]: Whitespace[137,139] value="\n\t"
      prelude[9]: Whitespace[196,198] value="\n\t"
      prelude[10]: Delim[198,199] value="."
      prelude[11]: Ident[199,202] value="bar"
      prelude[12]: Whitespace[202,204] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
.foo {
  /* stylelint-disable-next-line selector-nested-pattern */
  .bar, /* stylelint-disable-next-line selector-nested-pattern */
  .bar,
  /* stylelint-disable-next-line selector-nested-pattern */
  .bar {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo {
	/* stylelint-disable-next-line selector-nested-pattern */
	.bar, /* stylelint-disable-next-line selector-nested-pattern */
	.bar,
	/* stylelint-disable-next-line selector-nested-pattern */
	.bar
	{}
}
```
