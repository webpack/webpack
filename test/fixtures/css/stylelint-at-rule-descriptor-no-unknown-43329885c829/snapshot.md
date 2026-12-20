## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] ident[21,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] at-keyword[27,36|28,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] ident[39,42] colon[42,43] whitespace[43,44] number[44,45]integer semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="font-feature-values" name[1,20] block[25,50]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,24] value="foo"
    prelude[2]: Whitespace[24,25] value=" "
    rules: AtRule[27,48] name="styleset" name[28,36] block[37,48]
      prelude: Whitespace[36,37] value=" "
      declarations: Declaration[39,45] name="bar" name[39,42] value[44,45]
        value: Number[44,45] value=1 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
@font-feature-values foo {
  @styleset {
    bar: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@font-feature-values foo{@styleset{bar:1}}
```

## prints {"mode":"copy"}: code

```
@font-feature-values foo { @styleset { bar: 1; } }
```
