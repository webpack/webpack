## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] delim[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,48] right-curly-bracket[48,49] at-keyword[49,55|50,55] whitespace[55,56] ident[56,61] left-curly-bracket[61,62] delim[62,63] ident[63,64] left-curly-bracket[64,65] ident[65,72] colon[72,73] number[73,74]integer right-curly-bracket[74,75] right-curly-bracket[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[0,77] name="layer" name[1,6] block[8,77]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="w"
    rules[0]: AtRule[9,35] name="layer" name[10,15] block[21,35]
      prelude[0]: Whitespace[15,16] value=" "
      prelude[1]: Ident[16,21] value="inner"
      rules: QualifiedRule[22,34] block[24,34]
        prelude[0]: Delim[22,23] value="."
        prelude[1]: Ident[23,24] value="b"
        declarations: Declaration[25,33] name="margin" name[25,31] value[32,33]
          value: Number[32,33] value=0 integer value[32,33]
    rules[1]: QualifiedRule[35,49] block[37,49]
      prelude[0]: Delim[35,36] value="."
      prelude[1]: Ident[36,37] value="c"
      declarations: Declaration[38,48] name="color" name[38,43] value[44,48]
        value: Ident[44,48] value="blue"
    rules[2]: AtRule[49,76] name="layer" name[50,55] block[61,76]
      prelude[0]: Whitespace[55,56] value=" "
      prelude[1]: Ident[56,61] value="inner"
      rules: QualifiedRule[62,75] block[64,75]
        prelude[0]: Delim[62,63] value="."
        prelude[1]: Ident[63,64] value="d"
        declarations: Declaration[65,74] name="padding" name[65,72] value[73,74]
          value: Number[73,74] value=0 integer value[73,74]
```

## prints {"mode":"beautify"}: code

```
@layer w {
  @layer inner {
    .b {
      margin: 0;
    }
  }
  .c {
    color: blue;
  }
  @layer inner {
    .d {
      padding: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@layer w{@layer inner{.b{margin:0}.d{padding:0}}.c{color:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@layer w{@layer inner{.b{margin:0}.d{padding:0}}.c{color:blue}}
```

## prints {"mode":"copy"}: code

```
@layer w{@layer inner{.b{margin:0}}.c{color:blue}@layer inner{.d{padding:0}}}
```
