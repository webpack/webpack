## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] ident[13,14] right-curly-bracket[14,15] right-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] at-keyword[22,28|23,28] whitespace[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,34] colon[34,35] ident[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: AtRule[0,16] name="layer" name[1,6] block[8,16]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,15] block[10,15]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,14] name="b" name[11,12] value[13,14]
        value: Ident[13,14] value="c"
  rules[1]: QualifiedRule[16,22] block[17,22]
    prelude: Ident[16,17] value="t"
    declarations: Declaration[18,21] name="u" name[18,19] value[20,21]
      value: Ident[20,21] value="v"
  rules[2]: AtRule[22,38] name="layer" name[23,28] block[30,38]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: Ident[29,30] value="x"
    rules: QualifiedRule[31,37] block[32,37]
      prelude: Ident[31,32] value="e"
      declarations: Declaration[33,36] name="b" name[33,34] value[35,36]
        value: Ident[35,36] value="c"
```

## prints {"mode":"beautify"}: code

```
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

## prints {"mergeDistantRules":true,"mode":"minify"}: code

```
@layer x{a,e{b:c}}t{u:v}
```

## prints {"mode":"copy"}: code

```
@layer x{a{b:c}}t{u:v}@layer x{e{b:c}}
```
