## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,9|5,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] at-keyword[14,19|15,19] colon[19,20] whitespace[20,21] at-keyword[21,26|22,26] whitespace[26,27] delim[27,28] whitespace[28,29] number[29,30]integer semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules[0]: AtRule[4,12] name="less" name[5,9]
      prelude[0]: Colon[9,10] value=":"
      prelude[1]: Whitespace[10,11] value=" "
      prelude[2]: Number[11,12] value=0 integer value[11,12]
    rules[1]: AtRule[14,30] name="less" name[15,19]
      prelude[0]: Colon[19,20] value=":"
      prelude[1]: Whitespace[20,21] value=" "
      prelude[2]: AtKeyword[21,26] value="less" name[22,26]
      prelude[3]: Whitespace[26,27] value=" "
      prelude[4]: Delim[27,28] value="+"
      prelude[5]: Whitespace[28,29] value=" "
      prelude[6]: Number[29,30] value=1 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  @less : 0;
  @less : @less + 1;
}

```

## prints {"mode":"minify"}: code

```
a{@less: 0;@less: @less + 1}
```

## prints {"mode":"copy"}: code

```
a { @less: 0; @less: @less + 1; }
```
