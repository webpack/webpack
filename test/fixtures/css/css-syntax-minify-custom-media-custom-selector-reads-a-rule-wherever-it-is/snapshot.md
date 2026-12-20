## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] right-curly-bracket[25,26] at-keyword[26,32|27,32] whitespace[32,33] ident[33,34] left-curly-bracket[34,35] at-keyword[35,48|36,48] whitespace[48,49] ident[49,52] whitespace[52,53] left-parenthesis[53,54] ident[54,55] colon[55,56] number[56,57]integer right-parenthesis[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules[0]: AtRule[0,26] name="media" name[1,6] block[12,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,12] value="("
      value: Ident[8,11] value="--m"
    rules: QualifiedRule[13,25] block[14,25]
      prelude: Ident[13,14] value="a"
      declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
  rules[1]: AtRule[26,59] name="layer" name[27,32] block[34,59]
    prelude[0]: Whitespace[32,33] value=" "
    prelude[1]: Ident[33,34] value="x"
    rules: AtRule[35,58] name="custom-media" name[36,48]
      prelude[0]: Whitespace[48,49] value=" "
      prelude[1]: Ident[49,52] value="--m"
      prelude[2]: Whitespace[52,53] value=" "
      prelude[3]: SimpleBlock[53,58] value="("
        value[0]: Ident[54,55] value="a"
        value[1]: Colon[55,56] value=":"
        value[2]: Number[56,57] value=1 integer value[56,57]
```

## prints {"mode":"beautify"}: code

```
@media (--m) {
  a {
    color: red;
  }
}
@layer x {
  @custom-media --m (a:1);
}

```

## prints {"mode":"minify"}: code

```
@media (--m){a{color:red}}@layer x{@custom-media --m (a:1)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media (a:1){a{color:red}}@layer x{}
```

## prints {"mode":"copy"}: code

```
@media (--m){a{color:red}}@layer x{@custom-media --m (a:1)}
```
