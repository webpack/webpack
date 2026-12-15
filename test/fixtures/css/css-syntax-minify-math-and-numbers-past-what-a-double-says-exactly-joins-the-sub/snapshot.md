## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="font-feature-values" name[1,20] block[22,36]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,22] value="F"
    rules[0]: QualifiedRule[23,29] block[24,29]
      prelude: Ident[23,24] value="x"
      declarations: Declaration[25,28] name="a" name[25,26] value[27,28]
        value: Number[27,28] value=1 integer value[27,28]
    rules[1]: QualifiedRule[29,35] block[30,35]
      prelude: Ident[29,30] value="y"
      declarations: Declaration[31,34] name="a" name[31,32] value[33,34]
        value: Number[33,34] value=1 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
@font-feature-values F {
  x {
    a: 1;
  }
  y {
    a: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@font-feature-values F{x,y{a:1}}
```

## prints {"mode":"copy"}: code

```
@font-feature-values F{x{a:1}y{a:1}}
```
