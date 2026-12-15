## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] ident[25,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,50] colon[50,51] whitespace[51,52] ident[52,59] whitespace[59,60] dimension[60,62|60,61|61,62]integer whitespace[62,63] ident[63,69] semicolon[69,70] whitespace[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules[0]: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="transition-property" name[4,23] value[25,32]
      value: Ident[25,32] value="opacity"
  rules[1]: QualifiedRule[36,72] block[38,72]
    prelude[0]: Ident[36,37] value="a"
    prelude[1]: Whitespace[37,38] value=" "
    declarations: Declaration[40,69] name="transition" name[40,50] value[52,69]
      value[0]: Ident[52,59] value="opacity"
      value[1]: Whitespace[59,60] value=" "
      value[2]: Dimension[60,62] name="s" value=1 integer name[61,62] value[60,61]
      value[3]: Whitespace[62,63] value=" "
      value[4]: Ident[63,69] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-property: opacity;
}
a {
  transition: opacity 1s linear;
}

```

## prints {"mode":"minify"}: code

```
a{transition-property:opacity}a{transition:opacity 1s linear}
```

## prints {"mode":"copy"}: code

```
a { transition-property: opacity; } a { transition: opacity 1s linear; }
```
