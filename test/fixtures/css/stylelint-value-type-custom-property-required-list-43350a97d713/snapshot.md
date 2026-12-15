## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,21|11,20] ident[21,23] whitespace[23,24] ident[24,28] comma[28,29] whitespace[29,30] ident[30,33] comma[33,34] whitespace[34,35] ident[35,39] right-parenthesis[39,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="color" name[4,9] value[11,40]
      value: Function[11,40] name="color-mix" name[11,20]
        value[0]: Ident[21,23] value="in"
        value[1]: Whitespace[23,24] value=" "
        value[2]: Ident[24,28] value="srgb"
        value[3]: Comma[28,29] value=","
        value[4]: Whitespace[29,30] value=" "
        value[5]: Ident[30,33] value="red"
        value[6]: Comma[33,34] value=","
        value[7]: Whitespace[34,35] value=" "
        value[8]: Ident[35,39] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(srgb .5 0 .5)}
```

## prints {"mode":"copy"}: code

```
a { color: color-mix(in srgb, red, blue); }
```
