## tokenizes: tokens

```
comment[0,59|2,57|0,2]/* whitespace[59,60] ident[60,61] left-square-bracket[61,62] ident[62,67] delim[67,68] ident[68,74] right-square-bracket[74,75] comma[75,76] whitespace[76,77] comment[77,136|79,134|77,79]/* whitespace[136,137] ident[137,138] left-square-bracket[138,139] ident[139,144] delim[144,145] delim[145,146] ident[146,149] right-square-bracket[149,150] comma[150,151] whitespace[151,152] comment[152,211|154,209|152,154]/* whitespace[211,212] ident[212,213] left-square-bracket[213,214] ident[214,219] delim[219,220] delim[220,221] ident[221,225] right-square-bracket[225,226] whitespace[226,227] left-curly-bracket[227,228] whitespace[228,229] right-curly-bracket[229,230] end=230
```

## parses: tree

```
Stylesheet[59,230]
  rules: QualifiedRule[60,230] block[227,230]
    prelude[0]: Ident[60,61] value="a"
    prelude[1]: SimpleBlock[61,75] value="["
      value[0]: Ident[62,67] value="title"
      value[1]: Delim[67,68] value="="
      value[2]: Ident[68,74] value="flower"
    prelude[2]: Comma[75,76] value=","
    prelude[3]: Whitespace[76,77] value=" "
    prelude[4]: Whitespace[136,137] value="\n"
    prelude[5]: Ident[137,138] value="a"
    prelude[6]: SimpleBlock[138,150] value="["
      value[0]: Ident[139,144] value="class"
      value[1]: Delim[144,145] value="^"
      value[2]: Delim[145,146] value="="
      value[3]: Ident[146,149] value="top"
    prelude[7]: Comma[150,151] value=","
    prelude[8]: Whitespace[151,152] value="\n"
    prelude[9]: Whitespace[211,212] value="\n"
    prelude[10]: Ident[212,213] value="a"
    prelude[11]: SimpleBlock[213,226] value="["
      value[0]: Ident[214,219] value="title"
      value[1]: Delim[219,220] value="~"
      value[2]: Delim[220,221] value="="
      value[3]: Ident[221,225] value="text"
    prelude[12]: Whitespace[226,227] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-attribute-quotes */
a[title="flower"], /* stylelint-disable-next-line selector-attribute-quotes */
a[class^="top"],
/* stylelint-disable-next-line selector-attribute-quotes */
a[title~="text"] {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-attribute-quotes */
a[title=flower], /* stylelint-disable-next-line selector-attribute-quotes */
a[class^=top],
/* stylelint-disable-next-line selector-attribute-quotes */
a[title~=text]
{ }
```
