## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,25] colon[25,26] number[26,27]integer whitespace[27,28] number[28,29]integer whitespace[29,30] number[30,31]integer dimension[31,36|31,34|34,36]integer semicolon[36,37] ident[37,44] colon[44,45] number[45,46]integer semicolon[46,47] ident[47,57] colon[57,58] ident[58,62] right-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: AtRule[0,64] name="starting-style" name[1,15] block[15,64]
    rules: QualifiedRule[16,63] block[18,63]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,36] name="margin" name[19,25] value[26,36]
        value[0]: Number[26,27] value=0 integer value[26,27]
        value[1]: Whitespace[27,28] value=" "
        value[2]: Number[28,29] value=0 integer value[28,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,31] value=0 integer value[30,31]
        value[5]: Dimension[31,36] name="px" value=-15 integer name[34,36] value[31,34]
      declarations[1]: Declaration[37,46] name="padding" name[37,44] value[45,46]
        value: Number[45,46] value=0 integer value[45,46]
      declarations[2]: Declaration[47,62] name="list-style" name[47,57] value[58,62]
        value: Ident[58,62] value="none"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    margin: 0 0 0 -15px;
    padding: 0;
    list-style: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{margin:0 0 0-15px;padding:0;list-style:none}}
```
