## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] comma[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,14] colon[14,15] ident[15,16] right-curly-bracket[16,17] right-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] colon[21,22] ident[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: AtRule[0,18] name="layer" name[1,6] block[8,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,17] block[12,17]
      prelude[0]: Ident[9,10] value="a"
      prelude[1]: Comma[10,11] value=","
      prelude[2]: Ident[11,12] value="e"
      declarations: Declaration[13,16] name="b" name[13,14] value[15,16]
        value: Ident[15,16] value="c"
  rules[1]: QualifiedRule[18,24] block[19,24]
    prelude: Ident[18,19] value="t"
    declarations: Declaration[20,23] name="u" name[20,21] value[22,23]
      value: Ident[22,23] value="v"
```

## prints {"mode":"beautify"}: code

```
@layer x {
  a,
  e {
    b: c;
  }
}
t {
  u: v;
}

```

## prints {"mode":"minify"}: code

```
@layer x{a,e{b:c}}t{u:v}
```

## prints {"mode":"copy"}: code

```
@layer x{a,e{b:c}}t{u:v}
```
