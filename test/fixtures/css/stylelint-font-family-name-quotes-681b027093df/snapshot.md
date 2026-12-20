## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,32|18,31] comma[32,33] whitespace[33,34] ident[34,52] comma[52,53] whitespace[53,54] string[54,64|55,63] comma[64,65] whitespace[65,66] ident[66,72] comma[72,73] whitespace[73,74] ident[74,84] semicolon[84,85] whitespace[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[2,87]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,84] name="font-family" name[4,15] value[17,84]
      value[0]: String[17,32] value="-apple-system" value[18,31]
      value[1]: Comma[32,33] value=","
      value[2]: Whitespace[33,34] value=" "
      value[3]: Ident[34,52] value="BlinkMacSystemFont"
      value[4]: Comma[52,53] value=","
      value[5]: Whitespace[53,54] value=" "
      value[6]: String[54,64] value="Segoe UI" value[55,63]
      value[7]: Comma[64,65] value=","
      value[8]: Whitespace[65,66] value=" "
      value[9]: Ident[66,72] value="Roboto"
      value[10]: Comma[72,73] value=","
      value[11]: Whitespace[73,74] value=" "
      value[12]: Ident[74,84] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    "-apple-system", BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: '-apple-system', BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
```
