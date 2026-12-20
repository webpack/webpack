## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] at-keyword[27,33|28,33] whitespace[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,39] colon[39,40] number[40,41]integer right-curly-bracket[41,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="media" name[1,6] block[8,44]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="q"
    rules[0]: QualifiedRule[9,15] block[10,15]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,14] name="x" name[11,12] value[13,14]
        value: Number[13,14] value=1 integer value[13,14]
    rules[1]: QualifiedRule[15,21] block[16,21]
      prelude: Ident[15,16] value="a"
      declarations: Declaration[17,20] name="x" name[17,18] value[19,20]
        value: Number[19,20] value=1 integer value[19,20]
    rules[2]: QualifiedRule[21,27] block[22,27]
      prelude: Ident[21,22] value="a"
      declarations: Declaration[23,26] name="x" name[23,24] value[25,26]
        value: Number[25,26] value=1 integer value[25,26]
    rules[3]: AtRule[27,43] name="media" name[28,33] block[35,43]
      prelude[0]: Whitespace[33,34] value=" "
      prelude[1]: Ident[34,35] value="p"
      rules: QualifiedRule[36,42] block[37,42]
        prelude: Ident[36,37] value="a"
        declarations: Declaration[38,41] name="x" name[38,39] value[40,41]
          value: Number[40,41] value=1 integer value[40,41]
```

## prints {"mode":"beautify"}: code

```
@media q {
  a {
    x: 1;
  }
  a {
    x: 1;
  }
  a {
    x: 1;
  }
  @media p {
    a {
      x: 1;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media q{a{x:1}@media p{a{x:1}}}
```

## prints {"environment":{"browsers":["chrome 100"]},"mode":"minify"}: code

```
@media q{a{x:1}@media p{a{x:1}}}
```

## prints {"mode":"copy"}: code

```
@media q{a{x:1}a{x:1}a{x:1}@media p{a{x:1}}}
```
