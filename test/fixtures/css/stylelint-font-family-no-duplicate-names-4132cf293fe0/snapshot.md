## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,17] colon[17,18] whitespace[18,19] ident[19,26] comma[26,27] whitespace[27,28] string[28,37|29,36] comma[37,38] whitespace[38,39] ident[39,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[4,50]
    prelude[0]: Ident[0,3] value="pre"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,49] name="font-family" name[6,17] value[19,49]
      value[0]: Ident[19,26] value="My-font"
      value[1]: Comma[26,27] value=","
      value[2]: Whitespace[27,28] value=" "
      value[3]: String[28,37] value="My-font" value[29,36]
      value[4]: Comma[37,38] value=","
      value[5]: Whitespace[38,39] value=" "
      value[6]: Ident[39,49] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
pre {
  font-family: My-font, "My-font", sans-serif;
}

```

## prints {"mode":"minify"}: code

```
pre{font-family:My-font,My-font,sans-serif}
```

## prints {"mode":"copy"}: code

```
pre { font-family: My-font, "My-font", sans-serif}
```
