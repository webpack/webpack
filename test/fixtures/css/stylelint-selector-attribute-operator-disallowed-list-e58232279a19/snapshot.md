## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,17] left-square-bracket[17,18] ident[18,23] delim[23,24] delim[24,25] string[25,30|26,29] right-square-bracket[30,31] comma[31,32] whitespace[32,33] comment[33,48|35,46|33,35]/* whitespace[48,49] ident[49,50] left-square-bracket[50,51] ident[51,53] delim[53,54] delim[54,55] string[55,60|56,59] right-square-bracket[60,61] comma[61,62] whitespace[62,63] comment[63,78|65,76|63,65]/* whitespace[78,79] ident[79,80] left-square-bracket[80,81] ident[81,89] delim[89,90] delim[90,91] string[91,96|92,95] right-square-bracket[96,97] whitespace[97,98] left-curly-bracket[98,99] whitespace[99,100] right-curly-bracket[100,101] end=101
```

## parses: tree

```
Stylesheet[15,101]
  rules: QualifiedRule[16,101] block[98,101]
    prelude[0]: Ident[16,17] value="a"
    prelude[1]: SimpleBlock[17,31] value="["
      value[0]: Ident[18,23] value="class"
      value[1]: Delim[23,24] value="*"
      value[2]: Delim[24,25] value="="
      value[3]: String[25,30] value="foo" value[26,29]
    prelude[2]: Comma[31,32] value=","
    prelude[3]: Whitespace[32,33] value=" "
    prelude[4]: Whitespace[48,49] value="\n"
    prelude[5]: Ident[49,50] value="a"
    prelude[6]: SimpleBlock[50,61] value="["
      value[0]: Ident[51,53] value="id"
      value[1]: Delim[53,54] value="~"
      value[2]: Delim[54,55] value="="
      value[3]: String[55,60] value="foo" value[56,59]
    prelude[7]: Comma[61,62] value=","
    prelude[8]: Whitespace[62,63] value="\n"
    prelude[9]: Whitespace[78,79] value="\n"
    prelude[10]: Ident[79,80] value="a"
    prelude[11]: SimpleBlock[80,97] value="["
      value[0]: Ident[81,89] value="data-foo"
      value[1]: Delim[89,90] value="*"
      value[2]: Delim[90,91] value="="
      value[3]: String[91,96] value="foo" value[92,95]
    prelude[12]: Whitespace[97,98] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
a[class*="foo"], /* a comment */
a[id~="foo"],
/* a comment */
a[data-foo*="foo"] {
}

```

## prints {"mode":"copy"}: code

```
/* a comment */
a[class*="foo"], /* a comment */
a[id~="foo"],
/* a comment */
a[data-foo*="foo"]
{ }
```
