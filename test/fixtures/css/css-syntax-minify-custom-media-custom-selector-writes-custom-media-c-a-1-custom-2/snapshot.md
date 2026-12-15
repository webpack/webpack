## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] semicolon[23,24] at-keyword[24,37|25,37] whitespace[37,38] ident[38,41] whitespace[41,42] ident[42,48] semicolon[48,49] at-keyword[49,55|50,55] whitespace[55,56] left-parenthesis[56,57] left-parenthesis[57,58] ident[58,61] right-parenthesis[61,62] whitespace[62,63] ident[63,65] whitespace[65,66] left-parenthesis[66,67] ident[67,68] colon[68,69] number[69,70]integer right-parenthesis[70,71] right-parenthesis[71,72] whitespace[72,73] ident[73,75] whitespace[75,76] left-parenthesis[76,77] ident[77,80] right-parenthesis[80,81] left-curly-bracket[81,82] ident[82,83] left-curly-bracket[83,84] ident[84,89] colon[89,90] ident[90,93] right-curly-bracket[93,94] right-curly-bracket[94,95] end=95
```

## parses: tree

```
Stylesheet[0,95]
  rules[0]: AtRule[0,23] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--c"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,22] value=1 integer value[21,22]
  rules[1]: AtRule[24,48] name="custom-media" name[25,37]
    prelude[0]: Whitespace[37,38] value=" "
    prelude[1]: Ident[38,41] value="--s"
    prelude[2]: Whitespace[41,42] value=" "
    prelude[3]: Ident[42,48] value="screen"
  rules[2]: AtRule[49,95] name="media" name[50,55] block[81,95]
    prelude[0]: Whitespace[55,56] value=" "
    prelude[1]: SimpleBlock[56,72] value="("
      value[0]: SimpleBlock[57,62] value="("
        value: Ident[58,61] value="--c"
      value[1]: Whitespace[62,63] value=" "
      value[2]: Ident[63,65] value="or"
      value[3]: Whitespace[65,66] value=" "
      value[4]: SimpleBlock[66,71] value="("
        value[0]: Ident[67,68] value="x"
        value[1]: Colon[68,69] value=":"
        value[2]: Number[69,70] value=1 integer value[69,70]
    prelude[2]: Whitespace[72,73] value=" "
    prelude[3]: Ident[73,75] value="or"
    prelude[4]: Whitespace[75,76] value=" "
    prelude[5]: SimpleBlock[76,81] value="("
      value: Ident[77,80] value="--s"
    rules: QualifiedRule[82,94] block[83,94]
      prelude: Ident[82,83] value="a"
      declarations: Declaration[84,93] name="color" name[84,89] value[90,93]
        value: Ident[90,93] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --c (a:1);
@custom-media --s screen;
@media ((--c) or (x:1)) or (--s) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --c (a:1);@custom-media --s screen;@media ((--c) or (x:1)) or (--s){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media ((a:1) or (x:1)) or (--s){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --c (a:1);@custom-media --s screen;@media ((--c) or (x:1)) or (--s){a{color:red}}
```
