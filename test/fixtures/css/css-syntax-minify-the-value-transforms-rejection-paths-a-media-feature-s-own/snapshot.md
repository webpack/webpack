## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,26|18,24|24,26]number right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="media" name[1,6] block[27,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,27] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,26] name="px" value=480 name[24,26] value[18,24]
    rules: QualifiedRule[28,40] block[29,40]
      prelude: Ident[28,29] value="a"
      declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
        value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width:0480.0px) {
  a {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
@media (width>=480px){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (min-width:0480.0px){a{color:red}}
```
