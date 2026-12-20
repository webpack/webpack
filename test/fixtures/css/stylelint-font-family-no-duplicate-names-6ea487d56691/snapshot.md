## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,24|18,23] comma[24,25] whitespace[25,26] ident[26,31] comma[31,32] whitespace[32,33] string[33,40|34,39] comma[40,41] whitespace[41,42] ident[42,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="font-family" name[4,15] value[17,47]
      value[0]: String[17,24] value="Times" value[18,23]
      value[1]: Comma[24,25] value=","
      value[2]: Whitespace[25,26] value=" "
      value[3]: Ident[26,31] value="Times"
      value[4]: Comma[31,32] value=","
      value[5]: Whitespace[32,33] value=" "
      value[6]: String[33,40] value="serif" value[34,39]
      value[7]: Comma[40,41] value=","
      value[8]: Whitespace[41,42] value=" "
      value[9]: Ident[42,47] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Times", Times, "serif", serif;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Times,Times,"serif",serif}
```

## prints {"mode":"copy"}: code

```
a { font-family: 'Times', Times, "serif", serif; }
```
