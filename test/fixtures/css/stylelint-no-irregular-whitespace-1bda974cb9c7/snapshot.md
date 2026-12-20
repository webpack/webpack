## tokenizes: tokens

```
comment[0,57|2,55|0,2]/* whitespace[57,58] ident[58,60] comma[60,61] whitespace[61,62] comment[62,119|64,117|62,64]/* whitespace[119,120] ident[120,123] whitespace[123,124] comment[124,181|126,179|124,126]/* whitespace[181,182] ident[182,183] whitespace[183,184] left-curly-bracket[184,185] right-curly-bracket[185,186] end=186
```

## parses: tree

```
Stylesheet[57,186]
  rules: QualifiedRule[58,186] block[184,186]
    prelude[0]: Ident[58,60] value=" b"
    prelude[1]: Comma[60,61] value=","
    prelude[2]: Whitespace[61,62] value=" "
    prelude[3]: Whitespace[119,120] value="\n"
    prelude[4]: Ident[120,123] value="a b"
    prelude[5]: Whitespace[123,124] value="\n"
    prelude[6]: Whitespace[181,182] value="\n"
    prelude[7]: Ident[182,183] value=" "
    prelude[8]: Whitespace[183,184] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line no-irregular-whitespace */
 b, /* stylelint-disable-next-line no-irregular-whitespace */
a b
/* stylelint-disable-next-line no-irregular-whitespace */
  {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line no-irregular-whitespace */
 b, /* stylelint-disable-next-line no-irregular-whitespace */
a b
/* stylelint-disable-next-line no-irregular-whitespace */
 
{}
```
