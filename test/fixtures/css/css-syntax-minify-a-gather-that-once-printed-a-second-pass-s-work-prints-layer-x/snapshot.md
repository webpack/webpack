## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] at-keyword[10,16|11,16] whitespace[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] ident[23,24] right-curly-bracket[24,25] right-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,29] colon[29,30] ident[30,31] right-curly-bracket[31,32] at-keyword[32,38|33,38] whitespace[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,44] colon[44,45] ident[45,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: AtRule[0,10] name="layer" name[1,6] block[8,10]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
  rules[1]: AtRule[10,26] name="layer" name[11,16] block[18,26]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Ident[17,18] value="x"
    rules: QualifiedRule[19,25] block[20,25]
      prelude: Ident[19,20] value="a"
      declarations: Declaration[21,24] name="b" name[21,22] value[23,24]
        value: Ident[23,24] value="c"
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
}
@layer x {
  a {
    b: c;
  }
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
@layer x{}@layer x{a{b:c}}t{u:v}@layer x{e{b:c}}
```
