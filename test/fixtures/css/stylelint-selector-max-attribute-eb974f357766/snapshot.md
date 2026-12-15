## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] left-square-bracket[13,14] ident[14,18] delim[18,19] string[19,28|20,27] right-square-bracket[28,29] left-square-bracket[29,30] ident[30,44] delim[44,45] string[45,52|46,51] right-square-bracket[52,53] whitespace[53,54] left-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[54,56]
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
    prelude[3]: Whitespace[53,54] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"][name="message"][data-attribute="value"] {
}

```

## prints {"mode":"copy"}: code

```
[type="text"][name="message"][data-attribute="value"] {}
```
