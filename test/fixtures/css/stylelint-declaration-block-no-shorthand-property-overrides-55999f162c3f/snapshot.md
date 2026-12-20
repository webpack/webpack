## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] left-parenthesis[11,12] ident[12,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,28] colon[28,29] whitespace[29,30] dimension[30,34|30,32|32,34]integer semicolon[34,35] whitespace[35,36] ident[36,48] colon[48,49] whitespace[49,50] dimension[50,54|50,52|52,54]integer semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,57] name="media" name[5,10] block[19,57]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: SimpleBlock[11,18] value="("
        value: Ident[12,17] value="color"
      prelude[2]: Whitespace[18,19] value=" "
      declarations[0]: Declaration[21,34] name="padding" name[21,28] value[30,34]
        value: Dimension[30,34] name="px" value=10 integer name[32,34] value[30,32]
      declarations[1]: Declaration[36,54] name="padding-left" name[36,48] value[50,54]
        value: Dimension[50,54] name="px" value=20 integer name[52,54] value[50,52]
```

## prints {"mode":"beautify"}: code

```
a {
  @media (color) {
    padding: 10px;
    padding-left: 20px;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media (color){padding:10px 10px 10px 20px}}
```

## prints {"mode":"copy"}: code

```
a { @media (color) { padding: 10px; padding-left: 20px; }}
```
