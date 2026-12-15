## tokenizes: tokens

```
comment[0,52|2,50|0,2]/* whitespace[52,53] ident[53,54] comma[54,55] whitespace[55,56] comment[56,108|58,106|56,58]/* whitespace[108,109] ident[109,110] comma[110,111] whitespace[111,112] comment[112,164|114,162|112,114]/* whitespace[164,165] ident[165,166] whitespace[166,167] left-curly-bracket[167,168] right-curly-bracket[168,169] end=169
```

## parses: tree

```
Stylesheet[52,169]
  rules: QualifiedRule[53,169] block[167,169]
    prelude[0]: Ident[53,54] value="A"
    prelude[1]: Comma[54,55] value=","
    prelude[2]: Whitespace[55,56] value=" "
    prelude[3]: Whitespace[108,109] value="\n"
    prelude[4]: Ident[109,110] value="A"
    prelude[5]: Comma[110,111] value=","
    prelude[6]: Whitespace[111,112] value="\n"
    prelude[7]: Whitespace[164,165] value="\n"
    prelude[8]: Ident[165,166] value="A"
    prelude[9]: Whitespace[166,167] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-type-case */
A, /* stylelint-disable-next-line selector-type-case */
A,
/* stylelint-disable-next-line selector-type-case */
A {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-type-case */
A, /* stylelint-disable-next-line selector-type-case */
A,
/* stylelint-disable-next-line selector-type-case */
A
{}
```
