## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,31] colon[31,32] number[32,33]integer whitespace[33,34] number[34,35]integer whitespace[35,36] number[36,37]integer dimension[37,42|37,40|40,42]integer semicolon[42,43] ident[43,50] colon[50,51] number[51,52]integer semicolon[52,53] ident[53,63] colon[63,64] ident[64,68] right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: AtRule[0,70] name="media" name[1,6] block[21,70]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,69] block[24,69]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations[0]: Declaration[25,42] name="margin" name[25,31] value[32,42]
        value[0]: Number[32,33] value=0 integer value[32,33]
        value[1]: Whitespace[33,34] value=" "
        value[2]: Number[34,35] value=0 integer value[34,35]
        value[3]: Whitespace[35,36] value=" "
        value[4]: Number[36,37] value=0 integer value[36,37]
        value[5]: Dimension[37,42] name="px" value=-15 integer name[40,42] value[37,40]
      declarations[1]: Declaration[43,52] name="padding" name[43,50] value[51,52]
        value: Number[51,52] value=0 integer value[51,52]
      declarations[2]: Declaration[53,68] name="list-style" name[53,63] value[64,68]
        value: Ident[64,68] value="none"
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    margin: 0 0 0 -15px;
    padding: 0;
    list-style: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{margin:0 0 0-15px;padding:0;list-style:none}}
```
