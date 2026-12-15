## tokenizes: tokens

```
comment[0,57|2,55|0,2]/* whitespace[57,58] ident[58,59] at-keyword[59,65|60,65] whitespace[65,66] comment[66,123|68,121|66,68]/* whitespace[123,124] ident[124,125] whitespace[125,126] comment[126,183|128,181|126,128]/* whitespace[183,184] ident[184,195] whitespace[195,196] left-curly-bracket[196,197] right-curly-bracket[197,198] end=198
```

## parses: tree

```
Stylesheet[57,198]
  rules: QualifiedRule[58,198] block[196,198]
    prelude[0]: Ident[58,59] value=" "
    prelude[1]: AtKeyword[59,65] value="media" name[60,65]
    prelude[2]: Whitespace[65,66] value="\n"
    prelude[3]: Whitespace[123,124] value="\n"
    prelude[4]: Ident[124,125] value=" "
    prelude[5]: Whitespace[125,126] value=" "
    prelude[6]: Whitespace[183,184] value="\n"
    prelude[7]: Ident[184,195] value="only screen"
    prelude[8]: Whitespace[195,196] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line no-irregular-whitespace */
 @media
/* stylelint-disable-next-line no-irregular-whitespace */
  /* stylelint-disable-next-line no-irregular-whitespace */
only screen {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line no-irregular-whitespace */
 @media
/* stylelint-disable-next-line no-irregular-whitespace */
  /* stylelint-disable-next-line no-irregular-whitespace */
only screen
{}
```
