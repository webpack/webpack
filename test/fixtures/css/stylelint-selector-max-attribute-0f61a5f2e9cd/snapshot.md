## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] comma[13,14] whitespace[14,15] left-square-bracket[15,16] ident[16,20] delim[20,21] string[21,30|22,29] right-square-bracket[30,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] delim[34,35] whitespace[35,36] delim[36,37] whitespace[37,38] left-square-bracket[38,39] ident[39,53] delim[53,54] string[54,61|55,60] right-square-bracket[61,62] whitespace[62,63] left-curly-bracket[63,64] right-curly-bracket[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[32,67]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: Comma[13,14] value=","
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: SimpleBlock[15,31] value="["
      value[0]: Ident[16,20] value="name"
      value[1]: Delim[20,21] value="="
      value[2]: String[21,30] value="message" value[22,29]
    prelude[4]: Whitespace[31,32] value=" "
    rules: QualifiedRule[34,65] block[63,65]
      prelude[0]: Delim[34,35] value="&"
      prelude[1]: Whitespace[35,36] value=" "
      prelude[2]: Delim[36,37] value=">"
      prelude[3]: Whitespace[37,38] value=" "
      prelude[4]: SimpleBlock[38,62] value="["
        value[0]: Ident[39,53] value="data-attribute"
        value[1]: Delim[53,54] value="="
        value[2]: String[54,61] value="value" value[55,60]
      prelude[5]: Whitespace[62,63] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"],
[name="message"] {
  & > [data-attribute="value"] {
  }
}

```

## prints {"mode":"copy"}: code

```
[type="text"], [name="message"] { & > [data-attribute="value"] {} }
```
