## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] right-curly-bracket[19,20] at-keyword[20,26|21,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules[0]: AtRule[0,20] name="layer" name[1,6] block[6,20]
    rules: QualifiedRule[7,19] block[8,19]
      prelude: Ident[7,8] value="a"
      declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
        value: Ident[15,18] value="red"
  rules[1]: AtRule[20,40] name="layer" name[21,26] block[26,40]
    rules: QualifiedRule[27,39] block[28,39]
      prelude: Ident[27,28] value="a"
      declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
        value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer {
  a {
    color: red;
  }
}
@layer {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer{a{color:red}}@layer{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@layer{a{color:red}}@layer{a{color:red}}
```
