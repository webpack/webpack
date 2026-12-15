## tokenizes: tokens

```
comment[0,59|2,57|0,2]/* whitespace[59,60] ident[60,61] colon[61,62] ident[62,73] comma[73,74] whitespace[74,75] comment[75,134|77,132|75,77]/* whitespace[134,135] ident[135,136] colon[136,137] ident[137,148] comma[148,149] whitespace[149,150] comment[150,209|152,207|150,152]/* whitespace[209,210] ident[210,211] colon[211,212] ident[212,223] whitespace[223,224] left-curly-bracket[224,225] right-curly-bracket[225,226] end=226
```

## parses: tree

```
Stylesheet[59,226]
  rules: QualifiedRule[60,226] block[224,226]
    prelude[0]: Ident[60,61] value="a"
    prelude[1]: Colon[61,62] value=":"
    prelude[2]: Ident[62,73] value="first-child"
    prelude[3]: Comma[73,74] value=","
    prelude[4]: Whitespace[74,75] value=" "
    prelude[5]: Whitespace[134,135] value="\n"
    prelude[6]: Ident[135,136] value="a"
    prelude[7]: Colon[136,137] value=":"
    prelude[8]: Ident[137,148] value="first-child"
    prelude[9]: Comma[148,149] value=","
    prelude[10]: Whitespace[149,150] value="\n"
    prelude[11]: Whitespace[209,210] value="\n"
    prelude[12]: Ident[210,211] value="a"
    prelude[13]: Colon[211,212] value=":"
    prelude[14]: Ident[212,223] value="first-child"
    prelude[15]: Whitespace[223,224] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-max-pseudo-class */
a:first-child, /* stylelint-disable-next-line selector-max-pseudo-class */
a:first-child,
/* stylelint-disable-next-line selector-max-pseudo-class */
a:first-child {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-max-pseudo-class */
a:first-child, /* stylelint-disable-next-line selector-max-pseudo-class */
a:first-child,
/* stylelint-disable-next-line selector-max-pseudo-class */
a:first-child
{}
```
