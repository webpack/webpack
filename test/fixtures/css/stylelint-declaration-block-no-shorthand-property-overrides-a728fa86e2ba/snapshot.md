## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,29] colon[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] whitespace[35,36] ident[36,42] colon[42,43] whitespace[43,44] dimension[44,48|44,46|46,48]integer whitespace[48,49] ident[49,55] whitespace[55,56] ident[56,61] semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[2,64]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,34] name="border-inline-start-width" name[4,29] value[31,34]
      value: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
    declarations[1]: Declaration[36,61] name="border" name[36,42] value[44,61]
      value[0]: Dimension[44,48] name="px" value=20 integer name[46,48] value[44,46]
      value[1]: Whitespace[48,49] value=" "
      value[2]: Ident[49,55] value="dashed"
      value[3]: Whitespace[55,56] value=" "
      value[4]: Ident[56,61] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  border-inline-start-width: 1px;
  border: 20px dashed black;
}

```

## prints {"mode":"minify"}: code

```
a{border-inline-start-width:1px;border:20px dashed#000}
```

## prints {"mode":"copy"}: code

```
a { border-inline-start-width: 1px; border: 20px dashed black; }
```
