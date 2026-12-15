## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] at-keyword[18,24|19,24] whitespace[24,25] ident[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] ident[32,33] right-curly-bracket[33,34] right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="layer" name[1,6] block[8,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,35] block[11,35]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="p"
      rules[0]: QualifiedRule[12,18] block[13,18]
        prelude: Ident[12,13] value="a"
        declarations: Declaration[14,17] name="b" name[14,15] value[16,17]
          value: Ident[16,17] value="c"
      rules[1]: AtRule[18,28] name="layer" name[19,24] block[26,28]
        prelude[0]: Whitespace[24,25] value=" "
        prelude[1]: Ident[25,26] value="l"
      rules[2]: QualifiedRule[28,34] block[29,34]
        prelude: Ident[28,29] value="a"
        declarations: Declaration[30,33] name="b" name[30,31] value[32,33]
          value: Ident[32,33] value="c"
```

## prints {"mode":"beautify"}: code

```
@layer x {
  .p {
    a {
      b: c;
    }
    @layer l {
    }
    a {
      b: c;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@layer x{.p{@layer l{}a{b:c}}}
```

## prints {"mergeDistantRules":true,"mode":"minify"}: code

```
@layer x{.p{@layer l{}a{b:c}}}
```

## prints {"mode":"copy"}: code

```
@layer x{.p{a{b:c}@layer l{}a{b:c}}}
```
