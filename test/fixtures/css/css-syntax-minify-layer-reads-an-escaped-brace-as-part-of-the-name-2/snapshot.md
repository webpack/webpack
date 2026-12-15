## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] right-curly-bracket[18,19] at-keyword[19,25|20,25] whitespace[25,26] ident[26,30] left-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,34] colon[34,35] ident[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: AtRule[0,19] name="layer" name[1,6] block[11,19]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="a{b"
    rules: QualifiedRule[12,18] block[13,18]
      prelude: Ident[12,13] value="x"
      declarations: Declaration[14,17] name="c" name[14,15] value[16,17]
        value: Ident[16,17] value="d"
  rules[1]: AtRule[19,38] name="layer" name[20,25] block[30,38]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: Ident[26,30] value="a{b"
    rules: QualifiedRule[31,37] block[32,37]
      prelude: Ident[31,32] value="y"
      declarations: Declaration[33,36] name="e" name[33,34] value[35,36]
        value: Ident[35,36] value="f"
```

## prints {"mode":"beautify"}: code

```
@layer a\{b {
  x {
    c: d;
  }
}
@layer a\{b {
  y {
    e: f;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a\{b{x{c:d}y{e:f}}
```

## prints {"mode":"copy"}: code

```
@layer a\{b{x{c:d}}@layer a\{b{y{e:f}}
```
