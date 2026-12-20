## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] left-square-bracket[16,17] ident[17,21] delim[21,22] string[22,31|23,30] right-square-bracket[31,32] whitespace[32,33] delim[33,34] whitespace[34,35] delim[35,36] whitespace[36,37] left-curly-bracket[37,38] right-curly-bracket[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[14,41]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: Whitespace[13,14] value=" "
    rules: QualifiedRule[16,39] block[37,39]
      prelude[0]: SimpleBlock[16,32] value="["
        value[0]: Ident[17,21] value="name"
        value[1]: Delim[21,22] value="="
        value[2]: String[22,31] value="message" value[23,30]
      prelude[1]: Whitespace[32,33] value=" "
      prelude[2]: Delim[33,34] value=">"
      prelude[3]: Whitespace[34,35] value=" "
      prelude[4]: Delim[35,36] value="&"
      prelude[5]: Whitespace[36,37] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"] {
  [name="message"] > & {
  }
}

```

## prints {"mode":"copy"}: code

```
[type="text"] { [name="message"] > & {} }
```
