## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] comment[5,62|7,60|5,7]/* whitespace[62,64] ident[64,65] whitespace[65,66] comment[66,123|68,121|66,68]/* whitespace[123,125] ident[125,126] whitespace[126,128] comment[128,185|130,183|128,130]/* whitespace[185,187] ident[187,188] whitespace[188,190] left-curly-bracket[190,191] right-curly-bracket[191,192] whitespace[192,193] right-curly-bracket[193,194] end=194
```

## parses: tree

```
Stylesheet[0,194]
  rules: QualifiedRule[0,194] block[2,194]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[64,192] block[190,192]
      prelude[0]: Ident[64,65] value="b"
      prelude[1]: Whitespace[65,66] value=" "
      prelude[2]: Whitespace[123,125] value="\n\t"
      prelude[3]: Ident[125,126] value="b"
      prelude[4]: Whitespace[126,128] value="\n\t"
      prelude[5]: Whitespace[185,187] value="\n\t"
      prelude[6]: Ident[187,188] value="b"
      prelude[7]: Whitespace[188,190] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  /* stylelint-disable-next-line selector-nested-pattern */
  b /* stylelint-disable-next-line selector-nested-pattern */
  b
  /* stylelint-disable-next-line selector-nested-pattern */
  b {
  }
}

```

## prints {"mode":"copy"}: code

```
a {
	/* stylelint-disable-next-line selector-nested-pattern */
	b /* stylelint-disable-next-line selector-nested-pattern */
	b
	/* stylelint-disable-next-line selector-nested-pattern */
	b
	{}
}
```
