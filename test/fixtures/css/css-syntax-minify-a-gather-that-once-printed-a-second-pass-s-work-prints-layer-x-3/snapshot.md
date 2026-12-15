## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,14] right-curly-bracket[14,15] right-curly-bracket[15,16] at-keyword[16,22|17,22] whitespace[22,23] ident[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] colon[29,30] ident[30,31] right-curly-bracket[31,32] at-keyword[32,38|33,38] whitespace[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,44] colon[44,45] ident[45,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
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
  rules[2]: QualifiedRule[26,32] block[27,32]
    prelude: Ident[26,27] value="t"
    declarations: Declaration[28,31] name="u" name[28,29] value[30,31]
      value: Ident[30,31] value="v"
  rules[3]: AtRule[32,48] name="layer" name[33,38] block[40,48]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Ident[39,40] value="x"
    rules: QualifiedRule[41,47] block[42,47]
      prelude: Ident[41,42] value="e"
      declarations: Declaration[43,46] name="b" name[43,44] value[45,46]
        value: Ident[45,46] value="c"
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
t {
  u: v;
}
@layer x {
  e {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer x{a,e{b:c}}t{u:v}
```

## prints {"mode":"copy"}: code

```
@layer x{a{b:c}}@layer x{}t{u:v}@layer x{e{b:c}}
```
