## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,28] semicolon[28,29] whitespace[29,30] at-keyword[30,36|31,36] whitespace[36,37] left-parenthesis[37,38] ident[38,47] colon[47,48] whitespace[48,49] dimension[49,54|49,52|52,54]integer right-parenthesis[54,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,58] ident[58,63] colon[63,64] whitespace[64,65] ident[65,68] semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: AtRule[0,73] name="media" name[1,6] block[14,73]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    declarations: Declaration[16,28] name="color" name[16,21] value[23,28]
      value: Ident[23,28] value="green"
    rules: AtRule[30,71] name="media" name[31,36] block[56,71]
      prelude[0]: Whitespace[36,37] value=" "
      prelude[1]: SimpleBlock[37,55] value="("
        value[0]: Ident[38,47] value="min-width"
        value[1]: Colon[47,48] value=":"
        value[2]: Whitespace[48,49] value=" "
        value[3]: Dimension[49,54] name="px" value=768 integer name[52,54] value[49,52]
      prelude[2]: Whitespace[55,56] value=" "
      declarations: Declaration[58,68] name="color" name[58,63] value[65,68]
        value: Ident[65,68] value="Red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  color: green;
  @media (min-width: 768px) {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{color:green;@media (width>=768px){color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen { color: green; @media (min-width: 768px) { color: Red; } }
```
