## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] left-square-bracket[15,16] ident[16,20] delim[20,21] string[21,27|22,26] right-square-bracket[27,28] left-square-bracket[28,29] ident[29,33] delim[33,34] string[34,43|35,42] right-square-bracket[43,44] whitespace[44,45] left-curly-bracket[45,46] right-curly-bracket[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="media" name[1,6] block[13,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,47] block[45,47]
      prelude[0]: SimpleBlock[15,28] value="["
        value[0]: Ident[16,20] value="type"
        value[1]: Delim[20,21] value="="
        value[2]: String[21,27] value="text" value[22,26]
      prelude[1]: SimpleBlock[28,44] value="["
        value[0]: Ident[29,33] value="name"
        value[1]: Delim[33,34] value="="
        value[2]: String[34,43] value="message" value[35,42]
      prelude[2]: Whitespace[44,45] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print {
  [type="text"][name="message"] {
  }
}

```

## prints {"mode":"copy"}: code

```
@media print { [type="text"][name="message"] {} }
```
