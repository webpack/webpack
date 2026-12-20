## tokenizes: tokens

```
comment[0,51|2,49|0,2]/* whitespace[51,52] ident[52,53] comma[53,54] whitespace[54,55] comment[55,106|57,104|55,57]/* whitespace[106,107] ident[107,108] comma[108,109] whitespace[109,110] comment[110,161|112,159|110,112]/* whitespace[161,162] ident[162,163] whitespace[163,164] left-curly-bracket[164,165] right-curly-bracket[165,166] end=166
```

## parses: tree

```
Stylesheet[51,166]
  rules: QualifiedRule[52,166] block[164,166]
    prelude[0]: Ident[52,53] value="a"
    prelude[1]: Comma[53,54] value=","
    prelude[2]: Whitespace[54,55] value=" "
    prelude[3]: Whitespace[106,107] value="\n"
    prelude[4]: Ident[107,108] value="b"
    prelude[5]: Comma[108,109] value=","
    prelude[6]: Whitespace[109,110] value="\n"
    prelude[7]: Whitespace[161,162] value="\n"
    prelude[8]: Ident[162,163] value="c"
    prelude[9]: Whitespace[163,164] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-max-type */
a, /* stylelint-disable-next-line selector-max-type */
b,
/* stylelint-disable-next-line selector-max-type */
c {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-max-type */
a, /* stylelint-disable-next-line selector-max-type */
b,
/* stylelint-disable-next-line selector-max-type */
c
{}
```
