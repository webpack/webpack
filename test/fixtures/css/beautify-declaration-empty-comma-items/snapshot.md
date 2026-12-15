## tokenizes: tokens

```
delim[0,1] ident[1,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,17] ident[17,28] colon[28,29] whitespace[29,30] ident[30,35] comma[35,36] comma[36,37] ident[37,47] semicolon[47,48] whitespace[48,51] ident[51,62] colon[62,63] whitespace[63,64] comma[64,65] ident[65,70] semicolon[70,71] whitespace[71,74] ident[74,85] colon[85,86] whitespace[86,87] ident[87,92] comma[92,93] ident[93,103] comma[103,104] semicolon[104,105] whitespace[105,106] right-curly-bracket[106,107] whitespace[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules: QualifiedRule[0,107] block[13,107]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,12] value="empty-items"
    prelude[2]: Whitespace[12,13] value=" "
    declarations[0]: Declaration[17,47] name="font-family" name[17,28] value[30,47]
      value[0]: Ident[30,35] value="Arial"
      value[1]: Comma[35,36] value=","
      value[2]: Comma[36,37] value=","
      value[3]: Ident[37,47] value="sans-serif"
    declarations[1]: Declaration[51,70] name="font-family" name[51,62] value[64,70]
      value[0]: Comma[64,65] value=","
      value[1]: Ident[65,70] value="Arial"
    declarations[2]: Declaration[74,104] name="font-family" name[74,85] value[87,104]
      value[0]: Ident[87,92] value="Arial"
      value[1]: Comma[92,93] value=","
      value[2]: Ident[93,103] value="sans-serif"
      value[3]: Comma[103,104] value=","
```

## prints {"mode":"beautify"}: code

```
.empty-items {
  font-family: Arial, , sans-serif;
  font-family: , Arial;
  font-family: Arial, sans-serif,;
}

```

## prints {"mode":"minify"}: code

```
.empty-items{font-family:,Arial;font-family:Arial,sans-serif,}
```

## prints {"mode":"copy"}: code

```
.empty-items {
  font-family: Arial,,sans-serif;
  font-family: ,Arial;
  font-family: Arial,sans-serif,;
}

```
