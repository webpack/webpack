## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: AtRule[3,13] name="layer" name[4,9] block[11,13]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Ident[10,11] value="l"
    rules[1]: AtRule[13,23] name="layer" name[14,19] block[21,23]
      prelude[0]: Whitespace[19,20] value=" "
      prelude[1]: Ident[20,21] value="l"
```

## prints {"mode":"beautify"}: code

```
.p {
  @layer l {
  }
  @layer l {
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@layer l{}}
```

## prints {"mode":"copy"}: code

```
.p{@layer l{}@layer l{}}
```
