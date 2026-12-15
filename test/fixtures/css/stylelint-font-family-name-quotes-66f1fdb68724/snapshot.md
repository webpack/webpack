## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,30] comma[30,31] whitespace[31,32] ident[32,50] comma[50,51] whitespace[51,52] ident[52,57] whitespace[57,58] ident[58,60] comma[60,61] whitespace[61,62] ident[62,68] comma[68,69] whitespace[69,70] ident[70,80] semicolon[80,81] whitespace[81,82] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: QualifiedRule[0,83] block[2,83]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,80] name="font-family" name[4,15] value[17,80]
      value[0]: Ident[17,30] value="-apple-system"
      value[1]: Comma[30,31] value=","
      value[2]: Whitespace[31,32] value=" "
      value[3]: Ident[32,50] value="BlinkMacSystemFont"
      value[4]: Comma[50,51] value=","
      value[5]: Whitespace[51,52] value=" "
      value[6]: Ident[52,57] value="Segoe"
      value[7]: Whitespace[57,58] value=" "
      value[8]: Ident[58,60] value="UI"
      value[9]: Comma[60,61] value=","
      value[10]: Whitespace[61,62] value=" "
      value[11]: Ident[62,68] value="Roboto"
      value[12]: Comma[68,69] value=","
      value[13]: Whitespace[69,70] value=" "
      value[14]: Ident[70,80] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    -apple-system,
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
a { font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif; }
```
