## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] ident[22,24] semicolon[24,25] at-keyword[25,38|26,38] whitespace[38,39] ident[39,42] whitespace[42,43] left-parenthesis[43,44] ident[44,45] colon[45,46] number[46,47]integer right-parenthesis[47,48] semicolon[48,49] at-keyword[49,55|50,55] whitespace[55,56] left-parenthesis[56,57] ident[57,60] right-parenthesis[60,61] left-curly-bracket[61,62] colon[62,63] ident[63,66] left-curly-bracket[66,67] ident[67,72] colon[72,73] ident[73,76] right-curly-bracket[76,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules[0]: AtRule[0,24] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--m"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Ident[22,24] value="h1"
  rules[1]: AtRule[25,48] name="custom-media" name[26,38]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Ident[39,42] value="--m"
    prelude[2]: Whitespace[42,43] value=" "
    prelude[3]: SimpleBlock[43,48] value="("
      value[0]: Ident[44,45] value="x"
      value[1]: Colon[45,46] value=":"
      value[2]: Number[46,47] value=1 integer value[46,47]
  rules[2]: AtRule[49,78] name="media" name[50,55] block[61,78]
    prelude[0]: Whitespace[55,56] value=" "
    prelude[1]: SimpleBlock[56,61] value="("
      value: Ident[57,60] value="--m"
    rules: QualifiedRule[62,77] block[66,77]
      prelude[0]: Colon[62,63] value=":"
      prelude[1]: Ident[63,66] value="--m"
      declarations: Declaration[67,76] name="color" name[67,72] value[73,76]
        value: Ident[73,76] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--m h1;
@custom-media --m (x:1);
@media (--m) {
  :--m {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--m h1;@custom-media --m (x:1);@media (--m){:--m{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
@media (x:1){:is(h1){color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--m h1;@custom-media --m (x:1);@media (--m){:--m{color:red}}
```
