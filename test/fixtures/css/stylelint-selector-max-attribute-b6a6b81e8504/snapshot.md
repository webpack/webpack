## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] at-keyword[16,22|17,22] whitespace[22,23] ident[23,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,31] left-square-bracket[31,32] ident[32,36] delim[36,37] string[37,46|38,45] right-square-bracket[46,47] whitespace[47,48] left-curly-bracket[48,49] right-curly-bracket[49,50] whitespace[50,51] right-curly-bracket[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[14,54]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: Whitespace[13,14] value=" "
    rules: AtRule[16,52] name="media" name[17,22] block[29,52]
      prelude[0]: Whitespace[22,23] value=" "
      prelude[1]: Ident[23,28] value="print"
      prelude[2]: Whitespace[28,29] value=" "
      rules: QualifiedRule[31,50] block[48,50]
        prelude[0]: SimpleBlock[31,47] value="["
          value[0]: Ident[32,36] value="name"
          value[1]: Delim[36,37] value="="
          value[2]: String[37,46] value="message" value[38,45]
        prelude[1]: Whitespace[47,48] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"] {
  @media print {
    [name="message"] {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
[type="text"] { @media print { [name="message"] {} } }
```
