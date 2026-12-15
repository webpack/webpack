## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,21|11,20] ident[21,23] whitespace[23,24] ident[24,28] comma[28,29] whitespace[29,30] ident[30,41] comma[41,42] whitespace[42,43] ident[43,46] right-parenthesis[46,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="color" name[4,9] value[11,47]
      value: Function[11,47] name="color-mix" name[11,20]
        value[0]: Ident[21,23] value="in"
        value[1]: Whitespace[23,24] value=" "
        value[2]: Ident[24,28] value="srgb"
        value[3]: Comma[28,29] value=","
        value[4]: Whitespace[29,30] value=" "
        value[5]: Ident[30,41] value="transparent"
        value[6]: Comma[41,42] value=","
        value[7]: Whitespace[42,43] value=" "
        value[8]: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, transparent, red);
}

```

## prints {"mode":"minify"}: code

```
a{color:#ff000080}
```

## prints {"mode":"copy"}: code

```
a { color: color-mix(in srgb, transparent, red); }
```
