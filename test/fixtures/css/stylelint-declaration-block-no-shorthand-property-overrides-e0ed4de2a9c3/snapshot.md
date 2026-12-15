## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] ident[25,32] semicolon[32,33] whitespace[33,34] ident[34,44] colon[44,45] whitespace[45,46] ident[46,53] whitespace[53,54] dimension[54,56|54,55|55,56]integer whitespace[56,57] ident[57,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[2,66]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,32] name="transition-property" name[4,23] value[25,32]
      value: Ident[25,32] value="opacity"
    declarations[1]: Declaration[34,63] name="transition" name[34,44] value[46,63]
      value[0]: Ident[46,53] value="opacity"
      value[1]: Whitespace[53,54] value=" "
      value[2]: Dimension[54,56] name="s" value=1 integer name[55,56] value[54,55]
      value[3]: Whitespace[56,57] value=" "
      value[4]: Ident[57,63] value="linear"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-property: opacity;
  transition: opacity 1s linear;
}

```

## prints {"mode":"minify"}: code

```
a{transition-property:opacity;transition:opacity 1s linear}
```

## prints {"mode":"copy"}: code

```
a { transition-property: opacity; transition: opacity 1s linear; }
```
