## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,26] comma[26,27] whitespace[27,28] ident[28,41] comma[41,42] whitespace[42,43] ident[43,61] comma[61,62] whitespace[62,63] string[63,73|64,72] comma[73,74] whitespace[74,75] string[75,83|76,82] comma[83,84] whitespace[84,85] ident[85,95] semicolon[95,96] whitespace[96,97] right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules: QualifiedRule[0,98] block[2,98]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,95] name="font-family" name[4,15] value[17,95]
      value[0]: Ident[17,26] value="system-ui"
      value[1]: Comma[26,27] value=","
      value[2]: Whitespace[27,28] value=" "
      value[3]: Ident[28,41] value="-apple-system"
      value[4]: Comma[41,42] value=","
      value[5]: Whitespace[42,43] value=" "
      value[6]: Ident[43,61] value="BlinkMacSystemFont"
      value[7]: Comma[61,62] value=","
      value[8]: Whitespace[62,63] value=" "
      value[9]: String[63,73] value="Segoe UI" value[64,72]
      value[10]: Comma[73,74] value=","
      value[11]: Whitespace[74,75] value=" "
      value[12]: String[75,83] value="Roboto" value[76,82]
      value[13]: Comma[83,84] value=","
      value[14]: Whitespace[84,85] value=" "
      value[15]: Ident[85,95] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; }
```
