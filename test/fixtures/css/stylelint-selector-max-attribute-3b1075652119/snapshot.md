## tokenizes: tokens

```
comment[0,56|2,54|0,2]/* whitespace[56,57] left-square-bracket[57,58] ident[58,61] right-square-bracket[61,62] comma[62,63] whitespace[63,64] comment[64,120|66,118|64,66]/* whitespace[120,121] left-square-bracket[121,122] ident[122,125] right-square-bracket[125,126] comma[126,127] whitespace[127,128] comment[128,184|130,182|128,130]/* whitespace[184,185] left-square-bracket[185,186] ident[186,189] right-square-bracket[189,190] whitespace[190,191] left-curly-bracket[191,192] right-curly-bracket[192,193] end=193
```

## parses: tree

```
Stylesheet[56,193]
  rules: QualifiedRule[57,193] block[191,193]
    prelude[0]: SimpleBlock[57,62] value="["
      value: Ident[58,61] value="foo"
    prelude[1]: Comma[62,63] value=","
    prelude[2]: Whitespace[63,64] value=" "
    prelude[3]: Whitespace[120,121] value="\n"
    prelude[4]: SimpleBlock[121,126] value="["
      value: Ident[122,125] value="bar"
    prelude[5]: Comma[126,127] value=","
    prelude[6]: Whitespace[127,128] value="\n"
    prelude[7]: Whitespace[184,185] value="\n"
    prelude[8]: SimpleBlock[185,190] value="["
      value: Ident[186,189] value="foo"
    prelude[9]: Whitespace[190,191] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-max-attribute */
[foo], /* stylelint-disable-next-line selector-max-attribute */
[bar],
/* stylelint-disable-next-line selector-max-attribute */
[foo] {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-max-attribute */
[foo], /* stylelint-disable-next-line selector-max-attribute */
[bar],
/* stylelint-disable-next-line selector-max-attribute */
[foo]
{}
```
