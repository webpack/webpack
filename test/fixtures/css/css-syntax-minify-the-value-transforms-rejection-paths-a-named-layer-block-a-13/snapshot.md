## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] left-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] right-curly-bracket[30,31] at-keyword[31,37|32,37] left-curly-bracket[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,45] colon[45,46] ident[46,49] right-curly-bracket[49,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="media" name[1,6] block[10,52]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,31] name="layer" name[12,17] block[17,31]
      rules: QualifiedRule[18,30] block[19,30]
        prelude: Ident[18,19] value="a"
        declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
          value: Ident[26,29] value="red"
    rules[1]: AtRule[31,51] name="layer" name[32,37] block[37,51]
      rules: QualifiedRule[38,50] block[39,50]
        prelude: Ident[38,39] value="b"
        declarations: Declaration[40,49] name="color" name[40,45] value[46,49]
          value: Ident[46,49] value="red"
```

## prints {"mode":"beautify"}: code

```
@media all {
  @layer {
    a {
      color: red;
    }
  }
  @layer {
    b {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@layer{a{color:red}}@layer{b{color:red}}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer{a{color:red}}@layer{b{color:red}}}
```
