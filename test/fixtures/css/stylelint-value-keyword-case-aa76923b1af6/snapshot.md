## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] left-square-bracket[15,16] ident[16,25] right-square-bracket[25,26] whitespace[26,27] dimension[27,32|27,30|30,32]integer whitespace[32,33] left-square-bracket[33,34] ident[34,43] whitespace[43,44] ident[44,53] right-square-bracket[53,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,54] name="grid-area" name[4,13] value[15,54]
      value[0]: SimpleBlock[15,26] value="["
        value: Ident[16,25] value="linename1"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,32] name="px" value=100 integer name[30,32] value[27,30]
      value[3]: Whitespace[32,33] value=" "
      value[4]: SimpleBlock[33,54] value="["
        value[0]: Ident[34,43] value="linename2"
        value[1]: Whitespace[43,44] value=" "
        value[2]: Ident[44,53] value="linename3"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: [linename1] 100px [linename2 linename3];
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:[linename1]100px[linename2 linename3]}
```

## prints {"mode":"copy"}: code

```
a { grid-area: [linename1] 100px [linename2 linename3]; }
```
