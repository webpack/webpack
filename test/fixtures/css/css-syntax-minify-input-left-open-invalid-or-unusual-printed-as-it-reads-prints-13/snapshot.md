## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] ident[6,7] left-curly-bracket[7,8] at-keyword[8,14|9,14] whitespace[14,15] ident[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] at-keyword[18,24|19,24] whitespace[24,25] ident[25,26] left-curly-bracket[26,27] at-keyword[27,33|28,33] whitespace[33,34] ident[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="laye" name[1,5] block[7,37]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Ident[6,7] value="x"
    rules[0]: AtRule[8,18] name="layer" name[9,14] block[16,18]
      prelude[0]: Whitespace[14,15] value=" "
      prelude[1]: Ident[15,16] value="x"
    rules[1]: AtRule[18,37] name="layer" name[19,24] block[26,37]
      prelude[0]: Whitespace[24,25] value=" "
      prelude[1]: Ident[25,26] value="x"
      rules: AtRule[27,37] name="layer" name[28,33] block[35,37]
        prelude[0]: Whitespace[33,34] value=" "
        prelude[1]: Ident[34,35] value="x"
```

## prints {"mode":"beautify"}: code

```
@laye x {
  @layer x {
  }
  @layer x {
    @layer x {
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@laye x{@layer x{@layer x{}}}
```

## prints {"as":"block-contents","mode":"minify"}: code

```
@laye x{@layer x{@layer x{}}}
```

## prints {"mode":"copy"}: code

```
@laye x{@layer x{}@layer x{@layer x{}
```
