## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] right-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] at-keyword[21,27|22,27] whitespace[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] right-curly-bracket[38,39] right-curly-bracket[39,40] at-keyword[40,46|41,46] whitespace[46,47] ident[47,48] left-curly-bracket[48,49] ident[49,50] left-curly-bracket[50,51] ident[51,54] colon[54,55] number[55,56]integer right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules[0]: AtRule[0,18] name="layer" name[1,6] block[8,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,17] block[10,17]
      prelude: Ident[9,10] value="i"
      declarations: Declaration[11,16] name="top" name[11,14] value[15,16]
        value: Number[15,16] value=0 integer value[15,16]
  rules[1]: QualifiedRule[18,40] block[20,40]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,20] value="x"
    rules: AtRule[21,39] name="layer" name[22,27] block[29,39]
      prelude[0]: Whitespace[27,28] value=" "
      prelude[1]: Ident[28,29] value="a"
      rules: QualifiedRule[30,38] block[31,38]
        prelude: Ident[30,31] value="j"
        declarations: Declaration[32,37] name="top" name[32,35] value[36,37]
          value: Number[36,37] value=0 integer value[36,37]
  rules[2]: AtRule[40,58] name="layer" name[41,46] block[48,58]
    prelude[0]: Whitespace[46,47] value=" "
    prelude[1]: Ident[47,48] value="a"
    rules: QualifiedRule[49,57] block[50,57]
      prelude: Ident[49,50] value="k"
      declarations: Declaration[51,56] name="top" name[51,54] value[55,56]
        value: Number[55,56] value=0 integer value[55,56]
```

## prints {"mode":"beautify"}: code

```
@layer a {
  i {
    top: 0;
  }
}
.x {
  @layer a {
    j {
      top: 0;
    }
  }
}
@layer a {
  k {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{i{top:0}}.x{@layer a{j{top:0}}}@layer a{k{top:0}}
```

## prints {"mode":"copy"}: code

```
@layer a{i{top:0}}.x{@layer a{j{top:0}}}@layer a{k{top:0}}
```
