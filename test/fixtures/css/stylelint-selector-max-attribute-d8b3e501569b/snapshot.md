## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] delim[16,17] colon[17,18] ident[18,23] whitespace[23,24] delim[24,25] whitespace[25,26] left-square-bracket[26,27] ident[27,41] delim[41,42] string[42,49|43,48] right-square-bracket[49,50] left-square-bracket[50,51] ident[51,67] delim[67,68] string[68,75|69,74] right-square-bracket[75,76] whitespace[76,77] left-curly-bracket[77,78] right-curly-bracket[78,79] whitespace[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: QualifiedRule[0,81] block[14,81]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: Whitespace[13,14] value=" "
    rules: QualifiedRule[16,79] block[77,79]
      prelude[0]: Delim[16,17] value="&"
      prelude[1]: Colon[17,18] value=":"
      prelude[2]: Ident[18,23] value="hover"
      prelude[3]: Whitespace[23,24] value=" "
      prelude[4]: Delim[24,25] value=">"
      prelude[5]: Whitespace[25,26] value=" "
      prelude[6]: SimpleBlock[26,50] value="["
        value[0]: Ident[27,41] value="data-attribute"
        value[1]: Delim[41,42] value="="
        value[2]: String[42,49] value="value" value[43,48]
      prelude[7]: SimpleBlock[50,76] value="["
        value[0]: Ident[51,67] value="data-attribute-2"
        value[1]: Delim[67,68] value="="
        value[2]: String[68,75] value="value" value[69,74]
      prelude[8]: Whitespace[76,77] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"] {
  &:hover > [data-attribute="value"][data-attribute-2="value"] {
  }
}

```

## prints {"mode":"copy"}: code

```
[type="text"] { &:hover > [data-attribute="value"][data-attribute-2="value"] {} }
```
