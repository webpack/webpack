## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] comment[5,61|7,59|5,7]/* whitespace[61,62] ident[62,63] whitespace[63,64] left-curly-bracket[64,65] right-curly-bracket[65,66] whitespace[66,67] comment[67,123|69,121|67,69]/* whitespace[123,124] ident[124,125] whitespace[125,126] comment[126,182|128,180|126,128]/* whitespace[182,183] left-curly-bracket[183,184] right-curly-bracket[184,185] whitespace[185,186] ident[186,187] whitespace[187,188] left-curly-bracket[188,189] right-curly-bracket[189,190] end=190
```

## parses: tree

```
Stylesheet[0,190]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[62,66] block[64,66]
    prelude[0]: Ident[62,63] value="a"
    prelude[1]: Whitespace[63,64] value=" "
  rules[2]: QualifiedRule[124,185] block[183,185]
    prelude[0]: Ident[124,125] value="a"
    prelude[1]: Whitespace[125,126] value="\n"
    prelude[2]: Whitespace[182,183] value=" "
  rules[3]: QualifiedRule[186,190] block[188,190]
    prelude[0]: Ident[186,187] value="a"
    prelude[1]: Whitespace[187,188] value="\n"
```

## prints {"mode":"beautify"}: code

```
a {
}
/* stylelint-disable-next-line no-duplicate-selectors */
a {
} /* stylelint-disable-next-line no-duplicate-selectors */
a
/* stylelint-disable-next-line no-duplicate-selectors */ {
}
a {
}

```

## prints {"mode":"copy"}: code

```
a {}
/* stylelint-disable-next-line no-duplicate-selectors */
a {} /* stylelint-disable-next-line no-duplicate-selectors */
a
/* stylelint-disable-next-line no-duplicate-selectors */ {}
a
{}
```
