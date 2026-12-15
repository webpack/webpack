## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] right-parenthesis[11,12] left-curly-bracket[12,13] colon[13,14] ident[14,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,36|24,36] whitespace[36,37] ident[37,40] whitespace[40,41] left-parenthesis[41,42] ident[42,51] colon[51,52] dimension[52,55|52,53|53,55]integer right-parenthesis[55,56] semicolon[56,57] at-keyword[57,73|58,73] whitespace[73,74] colon[74,75] ident[75,78] whitespace[78,79] ident[79,81] semicolon[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules[0]: AtRule[0,23] name="media" name[1,6] block[12,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,12] value="("
      value: Ident[8,11] value="--m"
    rules: QualifiedRule[13,22] block[17,22]
      prelude[0]: Colon[13,14] value=":"
      prelude[1]: Ident[14,17] value="--h"
      declarations: Declaration[18,21] name="b" name[18,19] value[20,21]
        value: Ident[20,21] value="c"
  rules[1]: AtRule[23,56] name="custom-media" name[24,36]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: Ident[37,40] value="--m"
    prelude[2]: Whitespace[40,41] value=" "
    prelude[3]: SimpleBlock[41,56] value="("
      value[0]: Ident[42,51] value="min-width"
      value[1]: Colon[51,52] value=":"
      value[2]: Dimension[52,55] name="px" value=1 integer name[53,55] value[52,53]
  rules[2]: AtRule[57,81] name="custom-selector" name[58,73]
    prelude[0]: Whitespace[73,74] value=" "
    prelude[1]: Colon[74,75] value=":"
    prelude[2]: Ident[75,78] value="--h"
    prelude[3]: Whitespace[78,79] value=" "
    prelude[4]: Ident[79,81] value="h1"
```

## prints {"mode":"beautify"}: code

```
@media (--m) {
  :--h {
    b: c;
  }
}
@custom-media --m (min-width: 1px);
@custom-selector :--h h1;

```

## prints {"mode":"minify"}: code

```
@media (--m){:--h{b:c}}@custom-media --m (width>=1px);@custom-selector :--h h1;
```

## prints {"mode":"minify","transforms":{"customMedia":true,"customSelectors":true}}: code

```
@media (width>=1px){:is(h1){b:c}}@custom-media --m (width>=1px);
```

## prints {"mode":"copy"}: code

```
@media (--m){:--h{b:c}}@custom-media --m (min-width:1px);@custom-selector :--h h1;
```
