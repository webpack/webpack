## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,14] right-curly-bracket[14,15] right-curly-bracket[15,16] at-keyword[16,22|17,22] whitespace[22,23] ident[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] at-keyword[26,32|27,32] whitespace[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,38] colon[38,39] ident[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: AtRule[0,16] name="layer" name[1,6] block[8,16]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,15] block[10,15]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,14] name="b" name[11,12] value[13,14]
        value: Ident[13,14] value="c"
  rules[1]: AtRule[16,26] name="layer" name[17,22] block[24,26]
    prelude[0]: Whitespace[22,23] value=" "
    prelude[1]: Ident[23,24] value="x"
  rules[2]: AtRule[26,42] name="layer" name[27,32] block[34,42]
    prelude[0]: Whitespace[32,33] value=" "
    prelude[1]: Ident[33,34] value="x"
    rules: QualifiedRule[35,41] block[36,41]
      prelude: Ident[35,36] value="d"
      declarations: Declaration[37,40] name="e" name[37,38] value[39,40]
        value: Ident[39,40] value="f"
```

## prints {"mode":"beautify"}: code

```
@layer x {
  a {
    b: c;
  }
}
@layer x {
}
@layer x {
  d {
    e: f;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer x{a{b:c}d{e:f}}
```

## prints {"mode":"copy"}: code

```
@layer x{a{b:c}}@layer x{}@layer x{d{e:f}}
```
