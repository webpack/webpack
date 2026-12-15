## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] left-square-bracket[13,14] ident[14,18] delim[18,19] string[19,28|20,27] right-square-bracket[28,29] left-square-bracket[29,30] ident[30,44] delim[44,45] string[45,52|46,51] right-square-bracket[52,53] colon[53,54] function[54,58|54,57] left-square-bracket[58,59] ident[59,67] right-square-bracket[67,68] right-parenthesis[68,69] whitespace[69,70] left-curly-bracket[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: QualifiedRule[0,72] block[70,72]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: SimpleBlock[13,29] value="["
      value[0]: Ident[14,18] value="name"
      value[1]: Delim[18,19] value="="
      value[2]: String[19,28] value="message" value[20,27]
    prelude[2]: SimpleBlock[29,53] value="["
      value[0]: Ident[30,44] value="data-attribute"
      value[1]: Delim[44,45] value="="
      value[2]: String[45,52] value="value" value[46,51]
    prelude[3]: Colon[53,54] value=":"
    prelude[4]: Function[54,69] name="not" name[54,57]
      value: SimpleBlock[58,68] value="["
        value: Ident[59,67] value="disabled"
    prelude[5]: Whitespace[69,70] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"][name="message"][data-attribute="value"]:not([disabled]) {
}

```

## prints {"mode":"copy"}: code

```
[type="text"][name="message"][data-attribute="value"]:not([disabled]) {}
```
