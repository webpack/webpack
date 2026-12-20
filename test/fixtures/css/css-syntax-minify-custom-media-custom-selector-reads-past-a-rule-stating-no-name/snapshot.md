## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] right-curly-bracket[25,26] at-keyword[26,39|27,39] whitespace[39,40] left-parenthesis[40,41] ident[41,42] colon[42,43] number[43,44]integer right-parenthesis[44,45] semicolon[45,46] at-keyword[46,59|47,59] whitespace[59,60] ident[60,63] whitespace[63,64] left-parenthesis[64,65] ident[65,66] colon[66,67] number[67,68]integer right-parenthesis[68,69] semicolon[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules[0]: AtRule[0,26] name="media" name[1,6] block[12,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,12] value="("
      value: Ident[8,11] value="--m"
    rules: QualifiedRule[13,25] block[14,25]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
  rules[1]: AtRule[26,45] name="custom-media" name[27,39]
    prelude[0]: Whitespace[39,40] value=" "
    prelude[1]: SimpleBlock[40,45] value="("
      value[0]: Ident[41,42] value="x"
      value[1]: Colon[42,43] value=":"
      value[2]: Number[43,44] value=1 integer value[43,44]
  rules[2]: AtRule[46,69] name="custom-media" name[47,59]
    prelude[0]: Whitespace[59,60] value=" "
    prelude[1]: Ident[60,63] value="--m"
    prelude[2]: Whitespace[63,64] value=" "
    prelude[3]: SimpleBlock[64,69] value="("
      value[0]: Ident[65,66] value="y"
      value[1]: Colon[66,67] value=":"
      value[2]: Number[67,68] value=1 integer value[67,68]
```

## prints {"mode":"beautify"}: code

```
@media (--m) {
  a {
    color: red;
  }
}
@custom-media (x:1);
@custom-media --m (y:1);

```

## prints {"mode":"minify"}: code

```
@media (--m){a{color:red}}@custom-media (x:1);@custom-media --m (y:1);
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (y:1){a{color:red}}@custom-media (x:1);
```

## prints {"mode":"copy"}: code

```
@media (--m){a{color:red}}@custom-media (x:1);@custom-media --m (y:1);
```
