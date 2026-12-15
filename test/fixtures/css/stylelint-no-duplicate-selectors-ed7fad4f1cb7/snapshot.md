## tokenizes: tokens

```
comment[0,56|2,54|0,2]/* whitespace[56,57] ident[57,58] comma[58,59] whitespace[59,60] comment[60,116|62,114|60,62]/* whitespace[116,117] ident[117,118] comma[118,119] whitespace[119,120] comment[120,176|122,174|120,122]/* whitespace[176,177] ident[177,178] whitespace[178,179] left-curly-bracket[179,180] right-curly-bracket[180,181] end=181
```

## parses: tree

```
Stylesheet[56,181]
  rules: QualifiedRule[57,181] block[179,181]
    prelude[0]: Ident[57,58] value="a"
    prelude[1]: Comma[58,59] value=","
    prelude[2]: Whitespace[59,60] value=" "
    prelude[3]: Whitespace[116,117] value="\n"
    prelude[4]: Ident[117,118] value="a"
    prelude[5]: Comma[118,119] value=","
    prelude[6]: Whitespace[119,120] value="\n"
    prelude[7]: Whitespace[176,177] value="\n"
    prelude[8]: Ident[177,178] value="a"
    prelude[9]: Whitespace[178,179] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line no-duplicate-selectors */
a, /* stylelint-disable-next-line no-duplicate-selectors */
a,
/* stylelint-disable-next-line no-duplicate-selectors */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line no-duplicate-selectors */
a, /* stylelint-disable-next-line no-duplicate-selectors */
a,
/* stylelint-disable-next-line no-duplicate-selectors */
a
{}
```
