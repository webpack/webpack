## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,16] colon[16,17] ident[17,22] right-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,34] colon[34,35] ident[35,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="media" name[1,6] block[10,44]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,23] block[12,23]
      prelude: Ident[11,12] value="a"
      declarations: Declaration[13,22] name="all" name[13,16] value[17,22]
        value: Ident[17,22] value="unset"
    rules[1]: QualifiedRule[23,29] block[24,29]
      prelude: Ident[23,24] value="b"
      declarations: Declaration[25,28] name="x" name[25,26] value[27,28]
        value: Number[27,28] value=1 integer value[27,28]
    rules[2]: QualifiedRule[29,43] block[30,43]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,42] name="all" name[31,34] value[35,42]
        value: Ident[35,42] value="initial"
```

## prints {"mode":"beautify"}: code

```
@media all {
  a {
    all: unset;
  }
  b {
    x: 1;
  }
  a {
    all: initial;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{a{all:unset}b{x:1}a{all:initial}}
```

## prints {"mode":"copy"}: code

```
@media all{a{all:unset}b{x:1}a{all:initial}}
```
