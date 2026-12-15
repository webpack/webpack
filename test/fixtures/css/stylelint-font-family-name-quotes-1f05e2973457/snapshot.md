## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,32|18,31] comma[32,33] whitespace[33,34] ident[34,52] comma[52,53] whitespace[53,54] ident[54,59] whitespace[59,60] ident[60,62] comma[62,63] whitespace[63,64] ident[64,70] comma[70,71] whitespace[71,72] ident[72,82] semicolon[82,83] whitespace[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules: QualifiedRule[0,85] block[2,85]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,82] name="font-family" name[4,15] value[17,82]
      value[0]: String[17,32] value="-apple-system" value[18,31]
      value[1]: Comma[32,33] value=","
      value[2]: Whitespace[33,34] value=" "
      value[3]: Ident[34,52] value="BlinkMacSystemFont"
      value[4]: Comma[52,53] value=","
      value[5]: Whitespace[53,54] value=" "
      value[6]: Ident[54,59] value="Segoe"
      value[7]: Whitespace[59,60] value=" "
      value[8]: Ident[60,62] value="UI"
      value[9]: Comma[62,63] value=","
      value[10]: Whitespace[63,64] value=" "
      value[11]: Ident[64,70] value="Roboto"
      value[12]: Comma[70,71] value=","
      value[13]: Whitespace[71,72] value=" "
      value[14]: Ident[72,82] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    "-apple-system",
    BlinkMacSystemFont,
    Segoe UI,
    Roboto,
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: '-apple-system', BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; }
```
