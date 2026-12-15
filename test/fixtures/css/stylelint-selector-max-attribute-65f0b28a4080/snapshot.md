## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] whitespace[13,14] left-square-bracket[14,15] ident[15,19] delim[19,20] string[20,29|21,28] right-square-bracket[29,30] whitespace[30,31] left-square-bracket[31,32] ident[32,46] delim[46,47] string[47,54|48,53] right-square-bracket[54,55] whitespace[55,56] left-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[56,58]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: Whitespace[13,14] value=" "
    prelude[2]: SimpleBlock[14,30] value="["
      value[0]: Ident[15,19] value="name"
      value[1]: Delim[19,20] value="="
      value[2]: String[20,29] value="message" value[21,28]
    prelude[3]: Whitespace[30,31] value=" "
    prelude[4]: SimpleBlock[31,55] value="["
      value[0]: Ident[32,46] value="data-attribute"
      value[1]: Delim[46,47] value="="
      value[2]: String[47,54] value="value" value[48,53]
    prelude[5]: Whitespace[55,56] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"] [name="message"] [data-attribute="value"] {
}

```

## prints {"mode":"copy"}: code

```
[type="text"] [name="message"] [data-attribute="value"] {}
```
