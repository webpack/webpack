## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] ident[21,22] left-curly-bracket[22,23] at-keyword[23,29|24,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] at-keyword[34,43|35,43] left-curly-bracket[43,44] ident[44,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] right-curly-bracket[48,49] at-keyword[49,69|50,69] whitespace[69,70] ident[70,71] left-curly-bracket[71,72] at-keyword[72,78|73,78] left-curly-bracket[78,79] ident[79,80] colon[80,81] number[81,82]integer right-curly-bracket[82,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules[0]: AtRule[0,49] name="font-feature-values" name[1,20] block[22,49]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,22] value="F"
    rules[0]: AtRule[23,34] name="swash" name[24,29] block[29,34]
      declarations: Declaration[30,33] name="a" name[30,31] value[32,33]
        value: Number[32,33] value=1 integer value[32,33]
    rules[1]: AtRule[34,48] name="styleset" name[35,43] block[43,48]
      declarations: Declaration[44,47] name="a" name[44,45] value[46,47]
        value: Number[46,47] value=1 integer value[46,47]
  rules[1]: AtRule[49,84] name="font-feature-values" name[50,69] block[71,84]
    prelude[0]: Whitespace[69,70] value=" "
    prelude[1]: Ident[70,71] value="G"
    rules: AtRule[72,83] name="swash" name[73,78] block[78,83]
      declarations: Declaration[79,82] name="a" name[79,80] value[81,82]
        value: Number[81,82] value=1 integer value[81,82]
```

## prints {"mode":"beautify"}: code

```
@font-feature-values F {
  @swash {
    a: 1;
  }
  @styleset {
    a: 1;
  }
}
@font-feature-values G {
  @swash {
    a: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@font-feature-values F{@swash{a:1}@styleset{a:1}}@font-feature-values G{@swash{a:1}}
```

## prints {"mode":"copy"}: code

```
@font-feature-values F{@swash{a:1}@styleset{a:1}}@font-feature-values G{@swash{a:1}}
```
