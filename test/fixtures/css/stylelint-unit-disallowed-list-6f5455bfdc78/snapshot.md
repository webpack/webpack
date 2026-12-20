## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] left-parenthesis[11,12] ident[12,21] colon[21,22] whitespace[22,23] dimension[23,28|23,26|26,28]integer right-parenthesis[28,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,32] ident[32,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] ident[39,48] colon[48,49] whitespace[49,50] dimension[50,54|50,52|52,54]integer whitespace[54,55] right-curly-bracket[55,56] whitespace[56,57] right-curly-bracket[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,58] name="media" name[5,10] block[30,58]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: SimpleBlock[11,29] value="("
        value[0]: Ident[12,21] value="min-width"
        value[1]: Colon[21,22] value=":"
        value[2]: Whitespace[22,23] value=" "
        value[3]: Dimension[23,28] name="px" value=960 integer name[26,28] value[23,26]
      prelude[2]: Whitespace[29,30] value=" "
      rules: QualifiedRule[32,56] block[37,56]
        prelude[0]: Ident[32,36] value="body"
        prelude[1]: Whitespace[36,37] value=" "
        declarations: Declaration[39,55] name="font-size" name[39,48] value[50,54]
          value: Dimension[50,54] name="em" value=13 integer name[52,54] value[50,52]
```

## prints {"mode":"beautify"}: code

```
a {
  @media (min-width: 960px) {
    body {
      font-size: 13em;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media (width>=960px){body{font-size:13em}}}
```

## prints {"mode":"copy"}: code

```
a { @media (min-width: 960px) { body { font-size: 13em } } }
```
