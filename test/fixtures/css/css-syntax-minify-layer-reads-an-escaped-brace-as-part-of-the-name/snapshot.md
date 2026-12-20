## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] right-curly-bracket[18,19] at-keyword[19,25|20,25] whitespace[25,26] ident[26,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,36] colon[36,37] ident[37,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules[0]: AtRule[0,19] name="layer" name[1,6] block[11,19]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="a{b"
    rules: QualifiedRule[12,18] block[13,18]
      prelude: Ident[12,13] value="x"
      declarations: Declaration[14,17] name="c" name[14,15] value[16,17]
        value: Ident[16,17] value="d"
  rules[1]: AtRule[19,40] name="layer" name[20,25] block[32,40]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: Ident[26,30] value="a{b"
    prelude[2]: Delim[30,31] value="."
    prelude[3]: Ident[31,32] value="c"
    rules: QualifiedRule[33,39] block[34,39]
      prelude: Ident[33,34] value="y"
      declarations: Declaration[35,38] name="e" name[35,36] value[37,38]
        value: Ident[37,38] value="f"
```

## prints {"mode":"beautify"}: code

```
@layer a\{b {
  x {
    c: d;
  }
}
@layer a\{b.c {
  y {
    e: f;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a\{b{x{c:d}}@layer a\{b.c{y{e:f}}
```

## prints {"mode":"copy"}: code

```
@layer a\{b{x{c:d}}@layer a\{b.c{y{e:f}}
```
