## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* whitespace[15,16] ident[16,19] left-square-bracket[19,20] ident[20,25] delim[25,26] delim[26,27] string[27,32|28,31] right-square-bracket[32,33] comma[33,34] whitespace[34,35] comment[35,50|37,48|35,37]/* whitespace[50,51] ident[51,54] left-square-bracket[54,55] ident[55,57] delim[57,58] delim[58,59] string[59,64|60,63] right-square-bracket[64,65] comma[65,66] whitespace[66,67] comment[67,82|69,80|67,69]/* whitespace[82,83] ident[83,86] left-square-bracket[86,87] ident[87,95] delim[95,96] delim[96,97] string[97,102|98,101] right-square-bracket[102,103] whitespace[103,104] left-curly-bracket[104,105] whitespace[105,106] ident[106,111] colon[111,112] whitespace[112,113] ident[113,116] semicolon[116,117] whitespace[117,118] right-curly-bracket[118,119] end=119
```

## parses: tree

```
Stylesheet[15,119]
  rules: QualifiedRule[16,119] block[104,119]
    prelude[0]: Ident[16,19] value="div"
    prelude[1]: SimpleBlock[19,33] value="["
      value[0]: Ident[20,25] value="class"
      value[1]: Delim[25,26] value="*"
      value[2]: Delim[26,27] value="="
      value[3]: String[27,32] value="foo" value[28,31]
    prelude[2]: Comma[33,34] value=","
    prelude[3]: Whitespace[34,35] value=" "
    prelude[4]: Whitespace[50,51] value="\n"
    prelude[5]: Ident[51,54] value="div"
    prelude[6]: SimpleBlock[54,65] value="["
      value[0]: Ident[55,57] value="id"
      value[1]: Delim[57,58] value="*"
      value[2]: Delim[58,59] value="="
      value[3]: String[59,64] value="foo" value[60,63]
    prelude[7]: Comma[65,66] value=","
    prelude[8]: Whitespace[66,67] value="\n"
    prelude[9]: Whitespace[82,83] value="\n"
    prelude[10]: Ident[83,86] value="div"
    prelude[11]: SimpleBlock[86,103] value="["
      value[0]: Ident[87,95] value="data-foo"
      value[1]: Delim[95,96] value="*"
      value[2]: Delim[96,97] value="="
      value[3]: String[97,102] value="foo" value[98,101]
    prelude[12]: Whitespace[103,104] value="\n"
    declarations: Declaration[106,116] name="color" name[106,111] value[113,116]
      value: Ident[113,116] value="red"
```

## prints {"mode":"beautify"}: code

```
/* a comment */
div[class*="foo"], /* a comment */
div[id*="foo"],
/* a comment */
div[data-foo*="foo"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
div[class*=foo],div[data-foo*=foo],div[id*=foo]{color:red}
```

## prints {"mode":"copy"}: code

```
/* a comment */
div[class*="foo"], /* a comment */
div[id*="foo"],
/* a comment */
div[data-foo*="foo"]
{ color: red; }
```
