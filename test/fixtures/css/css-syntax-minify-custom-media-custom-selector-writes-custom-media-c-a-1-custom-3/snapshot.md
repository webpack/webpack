## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] semicolon[23,24] at-keyword[24,37|25,37] whitespace[37,38] ident[38,41] whitespace[41,42] ident[42,48] semicolon[48,49] at-keyword[49,55|50,55] whitespace[55,56] ident[56,61] whitespace[61,62] ident[62,65] whitespace[65,66] left-parenthesis[66,67] left-parenthesis[67,68] ident[68,71] right-parenthesis[71,72] whitespace[72,73] ident[73,75] whitespace[75,76] left-parenthesis[76,77] ident[77,78] colon[78,79] number[79,80]integer right-parenthesis[80,81] right-parenthesis[81,82] whitespace[82,83] ident[83,86] whitespace[86,87] left-parenthesis[87,88] ident[88,91] right-parenthesis[91,92] left-curly-bracket[92,93] ident[93,94] left-curly-bracket[94,95] ident[95,100] colon[100,101] ident[101,104] right-curly-bracket[104,105] right-curly-bracket[105,106] end=106
```

## parses: tree

```
Stylesheet[0,106]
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
  rules[2]: AtRule[49,106] name="media" name[50,55] block[92,106]
    prelude[0]: Whitespace[55,56] value=" "
    prelude[1]: Ident[56,61] value="print"
    prelude[2]: Whitespace[61,62] value=" "
    prelude[3]: Ident[62,65] value="and"
    prelude[4]: Whitespace[65,66] value=" "
    prelude[5]: SimpleBlock[66,82] value="("
      value[0]: SimpleBlock[67,72] value="("
        value: Ident[68,71] value="--c"
      value[1]: Whitespace[72,73] value=" "
      value[2]: Ident[73,75] value="or"
      value[3]: Whitespace[75,76] value=" "
      value[4]: SimpleBlock[76,81] value="("
        value[0]: Ident[77,78] value="x"
        value[1]: Colon[78,79] value=":"
        value[2]: Number[79,80] value=1 integer value[79,80]
    prelude[6]: Whitespace[82,83] value=" "
    prelude[7]: Ident[83,86] value="and"
    prelude[8]: Whitespace[86,87] value=" "
    prelude[9]: SimpleBlock[87,92] value="("
      value: Ident[88,91] value="--s"
    rules: QualifiedRule[93,105] block[94,105]
      prelude: Ident[93,94] value="a"
      declarations: Declaration[95,104] name="color" name[95,100] value[101,104]
        value: Ident[101,104] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --c (a:1);
@custom-media --s screen;
@media print and ((--c) or (x:1)) and (--s) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --c (a:1);@custom-media --s screen;@media print and ((--c) or (x:1)) and (--s){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media print and ((a:1) or (x:1)) and (--s){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --c (a:1);@custom-media --s screen;@media print and ((--c) or (x:1)) and (--s){a{color:red}}
```
