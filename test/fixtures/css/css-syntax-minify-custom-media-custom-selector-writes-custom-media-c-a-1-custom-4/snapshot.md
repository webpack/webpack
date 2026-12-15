## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] semicolon[23,24] at-keyword[24,37|25,37] whitespace[37,38] ident[38,41] whitespace[41,42] ident[42,46] semicolon[46,47] at-keyword[47,53|48,53] whitespace[53,54] left-parenthesis[54,55] left-parenthesis[55,56] ident[56,59] right-parenthesis[59,60] whitespace[60,61] ident[61,63] whitespace[63,64] left-parenthesis[64,65] ident[65,66] colon[66,67] number[67,68]integer right-parenthesis[68,69] right-parenthesis[69,70] whitespace[70,71] left-parenthesis[71,72] ident[72,75] right-parenthesis[75,76] left-curly-bracket[76,77] ident[77,78] left-curly-bracket[78,79] ident[79,84] colon[84,85] ident[85,88] right-curly-bracket[88,89] right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules[0]: AtRule[0,23] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--c"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,22] value=1 integer value[21,22]
  rules[1]: AtRule[24,46] name="custom-media" name[25,37]
    prelude[0]: Whitespace[37,38] value=" "
    prelude[1]: Ident[38,41] value="--t"
    prelude[2]: Whitespace[41,42] value=" "
    prelude[3]: Ident[42,46] value="true"
  rules[2]: AtRule[47,90] name="media" name[48,53] block[76,90]
    prelude[0]: Whitespace[53,54] value=" "
    prelude[1]: SimpleBlock[54,70] value="("
      value[0]: SimpleBlock[55,60] value="("
        value: Ident[56,59] value="--c"
      value[1]: Whitespace[60,61] value=" "
      value[2]: Ident[61,63] value="or"
      value[3]: Whitespace[63,64] value=" "
      value[4]: SimpleBlock[64,69] value="("
        value[0]: Ident[65,66] value="x"
        value[1]: Colon[66,67] value=":"
        value[2]: Number[67,68] value=1 integer value[67,68]
    prelude[2]: Whitespace[70,71] value=" "
    prelude[3]: SimpleBlock[71,76] value="("
      value: Ident[72,75] value="--t"
    rules: QualifiedRule[77,89] block[78,89]
      prelude: Ident[77,78] value="a"
      declarations: Declaration[79,88] name="color" name[79,84] value[85,88]
        value: Ident[85,88] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --c (a:1);
@custom-media --t true;
@media ((--c) or (x:1)) (--t) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --c (a:1);@custom-media --t true;@media ((--c) or (x:1)) (--t){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media ((a:1) or (x:1)) (--t){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --c (a:1);@custom-media --t true;@media ((--c) or (x:1)) (--t){a{color:red}}
```
