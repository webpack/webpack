## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,17] colon[17,18] whitespace[18,19] string[19,28|20,27] comma[28,29] whitespace[29,30] string[30,39|31,38] comma[39,40] whitespace[40,41] ident[41,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[4,52]
    prelude[0]: Ident[0,3] value="pre"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,51] name="font-family" name[6,17] value[19,51]
      value[0]: String[19,28] value="my-font" value[20,27]
      value[1]: Comma[28,29] value=","
      value[2]: Whitespace[29,30] value=" "
      value[3]: String[30,39] value="my-font" value[31,38]
      value[4]: Comma[39,40] value=","
      value[5]: Whitespace[40,41] value=" "
      value[6]: Ident[41,51] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
pre {
  font-family: "my-font", "my-font", sans-serif;
}

```

## prints {"mode":"minify"}: code

```
pre{font-family:my-font,my-font,sans-serif}
```

## prints {"mode":"copy"}: code

```
pre { font-family: "my-font", "my-font", sans-serif}
```
