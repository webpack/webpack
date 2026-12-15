## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] ident[25,32] semicolon[32,33] whitespace[33,34] ident[34,52] colon[52,53] whitespace[53,54] ident[54,61] whitespace[61,62] dimension[62,64|62,63|63,64]integer whitespace[64,65] ident[65,71] semicolon[71,72] whitespace[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[2,74]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,32] name="transition-property" name[4,23] value[25,32]
      value: Ident[25,32] value="opacity"
    declarations[1]: Declaration[34,71] name="-webkit-transition" name[34,52] value[54,71]
      value[0]: Ident[54,61] value="opacity"
      value[1]: Whitespace[61,62] value=" "
      value[2]: Dimension[62,64] name="s" value=1 integer name[63,64] value[62,63]
      value[3]: Whitespace[64,65] value=" "
      value[4]: Ident[65,71] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-property: opacity;
  -webkit-transition: opacity 1s linear;
}

```

## prints {"mode":"minify"}: code

```
a{transition-property:opacity;-webkit-transition:opacity 1s linear}
```

## prints {"mode":"copy"}: code

```
a { transition-property: opacity; -webkit-transition: opacity 1s linear; }
```
