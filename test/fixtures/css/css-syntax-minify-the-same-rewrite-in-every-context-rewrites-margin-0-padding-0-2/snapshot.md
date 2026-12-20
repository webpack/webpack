## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,31] colon[31,32] number[32,33]integer semicolon[33,34] ident[34,41] colon[41,42] number[42,43]integer semicolon[43,44] ident[44,54] colon[54,55] ident[55,59] semicolon[59,60] ident[60,71] colon[71,72] dimension[72,77|72,75|75,77]integer right-curly-bracket[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: AtRule[0,79] name="media" name[1,6] block[21,79]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,78] block[24,78]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations[0]: Declaration[25,33] name="margin" name[25,31] value[32,33]
        value: Number[32,33] value=0 integer value[32,33]
      declarations[1]: Declaration[34,43] name="padding" name[34,41] value[42,43]
        value: Number[42,43] value=0 integer value[42,43]
      declarations[2]: Declaration[44,59] name="list-style" name[44,54] value[55,59]
        value: Ident[55,59] value="none"
      declarations[3]: Declaration[60,77] name="margin-left" name[60,71] value[72,77]
        value: Dimension[72,77] name="px" value=-15 integer name[75,77] value[72,75]
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    margin: 0;
    padding: 0;
    list-style: none;
    margin-left: -15px;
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
@media (width>=600px){.a{margin:0;padding:0;list-style:none;margin-left:-15px}}
```
