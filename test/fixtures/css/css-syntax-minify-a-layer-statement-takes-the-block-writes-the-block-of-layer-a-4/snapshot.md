## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] right-curly-bracket[28,29] at-keyword[29,35|30,35] whitespace[35,36] ident[36,37] semicolon[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: AtRule[0,29] name="layer" name[1,6] block[8,29]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,18] block[11,18]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="p"
      declarations: Declaration[12,17] name="top" name[12,15] value[16,17]
        value: Number[16,17] value=0 integer value[16,17]
    rules[1]: QualifiedRule[18,28] block[20,28]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,20] value="q"
      declarations: Declaration[21,27] name="left" name[21,25] value[26,27]
        value: Number[26,27] value=0 integer value[26,27]
  rules[1]: AtRule[29,37] name="layer" name[30,35]
    prelude[0]: Whitespace[35,36] value=" "
    prelude[1]: Ident[36,37] value="a"
```

## prints {"mode":"beautify"}: code

```
@layer a {
  .p {
    top: 0;
  }
  .q {
    left: 0;
  }
}
@layer a;

```

## prints {"mode":"minify"}: code

```
@layer a{.p{top:0}.q{left:0}}@layer a;
```

## prints {"mode":"copy"}: code

```
@layer a{.p{top:0}.q{left:0}}@layer a;
```
