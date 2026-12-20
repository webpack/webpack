## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,12] colon[12,13] ident[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,32|24,32] whitespace[32,33] left-parenthesis[33,34] ident[34,35] colon[35,36] ident[36,37] right-parenthesis[37,38] left-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,42] colon[42,43] number[43,44]integer right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: AtRule[0,23] name="supports" name[1,9] block[15,23]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,15] value="("
      value[0]: Ident[11,12] value="a"
      value[1]: Colon[12,13] value=":"
      value[2]: Ident[13,14] value="b"
    rules: QualifiedRule[16,22] block[17,22]
      prelude: Ident[16,17] value="i"
      declarations: Declaration[18,21] name="t" name[18,19] value[20,21]
        value: Number[20,21] value=0 integer value[20,21]
  rules[1]: AtRule[23,46] name="supports" name[24,32] block[38,46]
    prelude[0]: Whitespace[32,33] value=" "
    prelude[1]: SimpleBlock[33,38] value="("
      value[0]: Ident[34,35] value="a"
      value[1]: Colon[35,36] value=":"
      value[2]: Ident[36,37] value="b"
    rules: QualifiedRule[39,45] block[40,45]
      prelude: Ident[39,40] value="j"
      declarations: Declaration[41,44] name="t" name[41,42] value[43,44]
        value: Number[43,44] value=0 integer value[43,44]
```

## prints {"mode":"beautify"}: code

```
@supports (a: b) {
  i {
    t: 0;
  }
}
@supports (a: b) {
  j {
    t: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(a:b){i,j{t:0}}
```

## prints {"mode":"copy"}: code

```
@supports (a:b){i{t:0}}@supports (a:b){j{t:0}}
```
