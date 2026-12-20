## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] left-square-bracket[13,14] ident[14,18] delim[18,19] string[19,28|20,27] right-square-bracket[28,29] colon[29,30] function[30,34|30,33] left-square-bracket[34,35] ident[35,39] delim[39,40] string[40,48|41,47] right-square-bracket[48,49] left-square-bracket[49,50] ident[50,54] delim[54,55] string[55,64|56,63] right-square-bracket[64,65] right-parenthesis[65,66] whitespace[66,67] left-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,69] block[67,69]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: SimpleBlock[13,29] value="["
      value[0]: Ident[14,18] value="name"
      value[1]: Delim[18,19] value="="
      value[2]: String[19,28] value="message" value[20,27]
    prelude[2]: Colon[29,30] value=":"
    prelude[3]: Function[30,66] name="not" name[30,33]
      value[0]: SimpleBlock[34,49] value="["
        value[0]: Ident[35,39] value="type"
        value[1]: Delim[39,40] value="="
        value[2]: String[40,48] value="number" value[41,47]
      value[1]: SimpleBlock[49,65] value="["
        value[0]: Ident[50,54] value="name"
        value[1]: Delim[54,55] value="="
        value[2]: String[55,64] value="quality" value[56,63]
    prelude[4]: Whitespace[66,67] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"][name="message"]:not([type="number"][name="quality"]) {
}

```

## prints {"mode":"copy"}: code

```
[type="text"][name="message"]:not([type="number"][name="quality"]) {}
```
