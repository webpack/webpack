## tokenizes: tokens

```
at-keyword[0,16|1,16] semicolon[16,17] at-keyword[17,26|18,26] whitespace[26,27] left-parenthesis[27,28] ident[28,33] colon[33,34] ident[34,37] right-parenthesis[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] at-keyword[40,50|41,50] whitespace[50,51] ident[51,52] whitespace[52,53] string[53,56|54,55] semicolon[56,57] ident[57,58] left-curly-bracket[58,59] ident[59,60] colon[60,61] number[61,62]integer right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: AtRule[0,16] name="totally-unknown" name[1,16]
  rules[1]: AtRule[17,40] name="supports" name[18,26] block[38,40]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: SimpleBlock[27,38] value="("
      value[0]: Ident[28,33] value="color"
      value[1]: Colon[33,34] value=":"
      value[2]: Ident[34,37] value="red"
  rules[2]: AtRule[40,56] name="namespace" name[41,50]
    prelude[0]: Whitespace[50,51] value=" "
    prelude[1]: Ident[51,52] value="y"
    prelude[2]: Whitespace[52,53] value=" "
    prelude[3]: String[53,56] value="u" value[54,55]
  rules[3]: QualifiedRule[57,63] block[58,63]
    prelude: Ident[57,58] value="a"
    declarations: Declaration[59,62] name="b" name[59,60] value[61,62]
      value: Number[61,62] value=1 integer value[61,62]
```

## prints {"mode":"beautify"}: code

```
@totally-unknown;
@supports (color: red) {
}
@namespace y "u";
a {
  b: 1;
}

```

## prints {"mode":"minify"}: code

```
@totally-unknown;@supports(color:red){}@namespace y "u";a{b:1}
```

## prints {"mode":"copy"}: code

```
@totally-unknown;@supports (color:red){}@namespace y "u";a{b:1}
```
