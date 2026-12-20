## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] dimension[17,21|17,19|19,21]integer delim[21,22] dimension[22,26|22,24|24,26]integer whitespace[26,27] ident[27,40] comma[40,41] whitespace[41,42] ident[42,60] comma[60,61] whitespace[61,62] ident[62,72] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[2,75]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,72] name="font" name[4,8] value[10,72]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,21] name="px" value=14 integer name[19,21] value[17,19]
      value[3]: Delim[21,22] value="/"
      value[4]: Dimension[22,26] name="px" value=32 integer name[24,26] value[22,24]
      value[5]: Whitespace[26,27] value=" "
      value[6]: Ident[27,40] value="-apple-system"
      value[7]: Comma[40,41] value=","
      value[8]: Whitespace[41,42] value=" "
      value[9]: Ident[42,60] value="BlinkMacSystemFont"
      value[10]: Comma[60,61] value=","
      value[11]: Whitespace[61,62] value=" "
      value[12]: Ident[62,72] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
b {
  font:
    normal 14px/32px -apple-system,
    BlinkMacSystemFont,
    sans-serif;
}

```

## prints {"mode":"minify"}: code

```
b{font:14px/32px -apple-system,BlinkMacSystemFont,sans-serif}
```

## prints {"mode":"copy"}: code

```
b { font: normal 14px/32px -apple-system, BlinkMacSystemFont, sans-serif; }
```
