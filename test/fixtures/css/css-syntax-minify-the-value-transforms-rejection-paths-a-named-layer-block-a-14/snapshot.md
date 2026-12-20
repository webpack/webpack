## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] right-curly-bracket[17,18] at-keyword[18,24|19,24] whitespace[24,25] ident[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules[0]: AtRule[0,18] name="layer" name[1,6] block[8,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,17] block[10,17]
      prelude: Ident[9,10] value="i"
      declarations: Declaration[11,16] name="top" name[11,14] value[15,16]
        value: Number[15,16] value=0 integer value[15,16]
  rules[1]: AtRule[18,38] name="layer" name[19,24] block[28,38]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: Ident[25,26] value="a"
    prelude[2]: Delim[26,27] value="."
    prelude[3]: Ident[27,28] value="b"
    rules: QualifiedRule[29,37] block[30,37]
      prelude: Ident[29,30] value="j"
      declarations: Declaration[31,36] name="top" name[31,34] value[35,36]
        value: Number[35,36] value=0 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
@layer a {
  i {
    top: 0;
  }
}
@layer a.b {
  j {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a{i{top:0}}@layer a.b{j{top:0}}
```

## prints {"mode":"copy"}: code

```
@layer a{i{top:0}}@layer a.b{j{top:0}}
```
