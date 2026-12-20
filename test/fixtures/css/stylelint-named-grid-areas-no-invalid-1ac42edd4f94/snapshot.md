## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] string[10,12|11,11] whitespace[12,13] dimension[13,18|13,16|16,18]integer whitespace[18,19] string[19,22|20,21] whitespace[22,23] ident[23,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="grid" name[4,8] value[10,34]
      value[0]: String[10,12] value[11,11]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Dimension[13,18] name="px" value=200 integer name[16,18] value[13,16]
      value[3]: Whitespace[18,19] value=" "
      value[4]: String[19,22] value="b" value[20,21]
      value[5]: Whitespace[22,23] value=" "
      value[6]: Ident[23,34] value="min-content"
```

## prints {"mode":"beautify"}: code

```
a {
  grid: "" 200px "b" min-content;
}

```

## prints {"mode":"minify"}: code

```
a{grid:""200px"b"min-content}
```

## prints {"mode":"copy"}: code

```
a { grid: "" 200px "b" min-content; }
```
