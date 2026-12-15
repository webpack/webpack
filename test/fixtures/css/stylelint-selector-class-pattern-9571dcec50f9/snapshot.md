## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] comment[5,61|7,59|5,7]/* whitespace[61,63] delim[63,64] whitespace[64,65] delim[65,66] ident[66,69] comma[69,70] whitespace[70,71] comment[71,127|73,125|71,73]/* whitespace[127,129] delim[129,130] whitespace[130,131] delim[131,132] ident[132,135] comma[135,136] whitespace[136,138] comment[138,194|140,192|138,140]/* whitespace[194,196] delim[196,197] whitespace[197,198] delim[198,199] ident[199,202] whitespace[202,204] left-curly-bracket[204,205] right-curly-bracket[205,206] whitespace[206,207] right-curly-bracket[207,208] end=208
```

## parses: tree

```
Stylesheet[0,208]
  rules: QualifiedRule[0,208] block[2,208]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[63,206] block[204,206]
      prelude[0]: Delim[63,64] value="&"
      prelude[1]: Whitespace[64,65] value=" "
      prelude[2]: Delim[65,66] value="."
      prelude[3]: Ident[66,69] value="foo"
      prelude[4]: Comma[69,70] value=","
      prelude[5]: Whitespace[70,71] value=" "
      prelude[6]: Whitespace[127,129] value="\n\t"
      prelude[7]: Delim[129,130] value="&"
      prelude[8]: Whitespace[130,131] value=" "
      prelude[9]: Delim[131,132] value="."
      prelude[10]: Ident[132,135] value="foo"
      prelude[11]: Comma[135,136] value=","
      prelude[12]: Whitespace[136,138] value="\n\t"
      prelude[13]: Whitespace[194,196] value="\n\t"
      prelude[14]: Delim[196,197] value="&"
      prelude[15]: Whitespace[197,198] value=" "
      prelude[16]: Delim[198,199] value="."
      prelude[17]: Ident[199,202] value="foo"
      prelude[18]: Whitespace[202,204] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  /* stylelint-disable-next-line selector-class-pattern */
  & .foo, /* stylelint-disable-next-line selector-class-pattern */
  & .foo,
  /* stylelint-disable-next-line selector-class-pattern */
    &
    .foo {
  }
}

```

## prints {"mode":"copy"}: code

```
a {
	/* stylelint-disable-next-line selector-class-pattern */
	& .foo, /* stylelint-disable-next-line selector-class-pattern */
	& .foo,
	/* stylelint-disable-next-line selector-class-pattern */
	& .foo
	{}
}
```
