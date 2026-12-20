## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] semicolon[23,24] at-keyword[24,40|25,40] whitespace[40,41] colon[41,42] ident[42,45] whitespace[45,46] ident[46,48] semicolon[48,49] at-keyword[49,55|50,55] whitespace[55,56] left-parenthesis[56,57] ident[57,60] right-parenthesis[60,61] left-curly-bracket[61,62] colon[62,63] ident[63,66] left-curly-bracket[66,67] ident[67,72] colon[72,73] ident[73,76] right-curly-bracket[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules[0]: AtRule[0,23] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--m"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value[0]: Ident[19,20] value="x"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,22] value=1 integer value[21,22]
  rules[1]: AtRule[24,48] name="custom-selector" name[25,40]
    prelude[0]: Whitespace[40,41] value=" "
    prelude[1]: Colon[41,42] value=":"
    prelude[2]: Ident[42,45] value="--h"
    prelude[3]: Whitespace[45,46] value=" "
    prelude[4]: Ident[46,48] value="h1"
  rules[2]: AtRule[49,78] name="media" name[50,55] block[61,78]
    prelude[0]: Whitespace[55,56] value=" "
    prelude[1]: SimpleBlock[56,61] value="("
      value: Ident[57,60] value="--m"
    rules: QualifiedRule[62,77] block[66,77]
      prelude[0]: Colon[62,63] value=":"
      prelude[1]: Ident[63,66] value="--h"
      declarations: Declaration[67,76] name="color" name[67,72] value[73,76]
        value: Ident[73,76] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --m (x:1);
@custom-selector :--h h1;
@media (--m) {
  :--h {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --m (x:1);@custom-selector :--h h1;@media (--m){:--h{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@custom-selector :--h h1;@media (x:1){:--h{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
@custom-media --m (x:1);@media (--m){:is(h1){color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --m (x:1);@custom-selector :--h h1;@media (--m){:--h{color:red}}
```
