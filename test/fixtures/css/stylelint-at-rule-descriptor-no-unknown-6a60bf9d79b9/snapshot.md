## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] left-parenthesis[11,12] ident[12,17] whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,25|20,23|23,25]integer right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,34] colon[34,35] whitespace[35,36] ident[36,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,42] name="media" name[5,10] block[27,42]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: SimpleBlock[11,26] value="("
        value[0]: Ident[12,17] value="width"
        value[1]: Whitespace[17,18] value=" "
        value[2]: Delim[18,19] value=">"
        value[3]: Whitespace[19,20] value=" "
        value[4]: Dimension[20,25] name="px" value=400 integer name[23,25] value[20,23]
      prelude[2]: Whitespace[26,27] value=" "
      declarations: Declaration[29,39] name="color" name[29,34] value[36,39]
        value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @media (width > 400px) {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media (width>400px){color:red}}
```

## prints {"mode":"copy"}: code

```
a { @media (width > 400px) { color: red; } }
```
