## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,17] colon[17,18] whitespace[18,19] string[19,30|20,29] comma[30,31] whitespace[31,32] string[32,43|33,42] comma[43,44] whitespace[44,45] ident[45,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[4,56]
    prelude[0]: Ident[0,3] value="pre"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[6,55] name="font-family" name[6,17] value[19,55]
      value[0]: String[19,30] value="your-font" value[20,29]
      value[1]: Comma[30,31] value=","
      value[2]: Whitespace[31,32] value=" "
      value[3]: String[32,43] value="YOUR-font" value[33,42]
      value[4]: Comma[43,44] value=","
      value[5]: Whitespace[44,45] value=" "
      value[6]: Ident[45,55] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
pre {
  font-family: "your-font", "YOUR-font", sans-serif;
}

```

## prints {"mode":"minify"}: code

```
pre{font-family:your-font,YOUR-font,sans-serif}
```

## prints {"mode":"copy"}: code

```
pre { font-family: "your-font", "YOUR-font", sans-serif}
```
