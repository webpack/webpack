## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,17] left-square-bracket[17,18] ident[18,23] delim[23,24] ident[24,30] right-square-bracket[30,31] comma[31,32] whitespace[32,33] comment[33,48|35,46|33,35]/* whitespace[48,49] ident[49,50] left-square-bracket[50,51] ident[51,56] delim[56,57] delim[57,58] ident[58,61] right-square-bracket[61,62] comma[62,63] whitespace[63,64] comment[64,79|66,77|64,66]/* whitespace[79,80] ident[80,81] left-square-bracket[81,82] ident[82,87] delim[87,88] delim[88,89] ident[89,93] right-square-bracket[93,94] whitespace[94,95] left-curly-bracket[95,96] whitespace[96,97] right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[15,98]
  rules: QualifiedRule[16,98] block[95,98]
    prelude[0]: Ident[16,17] value="a"
    prelude[1]: SimpleBlock[17,31] value="["
      value[0]: Ident[18,23] value="title"
      value[1]: Delim[23,24] value="="
      value[2]: Ident[24,30] value="flower"
    prelude[2]: Comma[31,32] value=","
    prelude[3]: Whitespace[32,33] value=" "
    prelude[4]: Whitespace[48,49] value="\n"
    prelude[5]: Ident[49,50] value="a"
    prelude[6]: SimpleBlock[50,62] value="["
      value[0]: Ident[51,56] value="class"
      value[1]: Delim[56,57] value="^"
      value[2]: Delim[57,58] value="="
      value[3]: Ident[58,61] value="top"
    prelude[7]: Comma[62,63] value=","
    prelude[8]: Whitespace[63,64] value="\n"
    prelude[9]: Whitespace[79,80] value="\n"
    prelude[10]: Ident[80,81] value="a"
    prelude[11]: SimpleBlock[81,94] value="["
      value[0]: Ident[82,87] value="title"
      value[1]: Delim[87,88] value="~"
      value[2]: Delim[88,89] value="="
      value[3]: Ident[89,93] value="text"
    prelude[12]: Whitespace[94,95] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
a[title="flower"], /* a comment */
a[class^="top"],
/* a comment */
a[title~="text"] {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
a[title=flower], /* a comment */
a[class^=top],
/* a comment */
a[title~=text]
{ }
```
