## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,20] colon[20,21] ident[21,26] right-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,42] colon[42,43] ident[43,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="media" name[1,6] block[10,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,27] block[12,27]
      prelude: Ident[11,12] value="a"
      declarations: Declaration[13,26] name="display" name[13,20] value[21,26]
        value: Ident[21,26] value="block"
    rules[1]: QualifiedRule[27,33] block[28,33]
      prelude: Ident[27,28] value="b"
      declarations: Declaration[29,32] name="x" name[29,30] value[31,32]
        value: Number[31,32] value=1 integer value[31,32]
    rules[2]: QualifiedRule[33,48] block[34,48]
      prelude: Ident[33,34] value="a"
      declarations: Declaration[35,47] name="display" name[35,42] value[43,47]
        value: Ident[43,47] value="grid"
```

## prints {"mode":"beautify"}: code

```
@media all {
  a {
    display: block;
  }
  b {
    x: 1;
  }
  a {
    display: grid;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{a{display:block}b{x:1}a{display:grid}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
@media all{b{x:1}a{display:grid}}
```

## prints {"mode":"copy"}: code

```
@media all{a{display:block}b{x:1}a{display:grid}}
```
