## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,11] right-parenthesis[11,12] left-curly-bracket[12,13] colon[13,14] ident[14,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,36|24,36] whitespace[36,37] ident[37,40] whitespace[40,41] left-parenthesis[41,42] ident[42,51] colon[51,52] dimension[52,70|52,53|53,70]integer whitespace[70,71] colon[71,72] ident[72,75] whitespace[75,76] ident[76,78] semicolon[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules[0]: AtRule[0,23] name="media" name[1,6] block[12,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,12] value="("
      value: Ident[8,11] value="--m"
    rules: QualifiedRule[13,22] block[17,22]
      prelude[0]: Colon[13,14] value=":"
      prelude[1]: Ident[14,17] value="--h"
      declarations: Declaration[18,21] name="b" name[18,19] value[20,21]
        value: Ident[20,21] value="c"
  rules[1]: AtRule[23,79] name="custom-media" name[24,36]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: Ident[37,40] value="--m"
    prelude[2]: Whitespace[40,41] value=" "
    prelude[3]: SimpleBlock[41,79] value="("
      value[0]: Ident[42,51] value="min-width"
      value[1]: Colon[51,52] value=":"
      value[2]: Dimension[52,70] name="pxcustom-selector" value=1 integer name[53,70] value[52,53]
      value[3]: Whitespace[70,71] value=" "
      value[4]: Colon[71,72] value=":"
      value[5]: Ident[72,75] value="--h"
      value[6]: Whitespace[75,76] value=" "
      value[7]: Ident[76,78] value="h1"
      value[8]: Semicolon[78,79] value=";"
```

## prints {"mode":"beautify"}: code

```
@media (--m) {
  :--h {
    b: c;
  }
}
@custom-media --m (min-width:1pxcustom-selector :--h h1;);

```

## prints {"mode":"minify"}: code

```
@media (--m){:--h{b:c}}@custom-media --m (width>=1pxcustom-selector:--h h1;);
```

## prints {"transforms":{"shortenNumbers":false,"shortenColors":false,"customMedia":true,"customSelectors":true},"mode":"minify"}: code

```
@media (width>=1pxcustom-selector:--h h1;;){:--h{b:c}}@custom-media --m (width>=1pxcustom-selector:--h h1;);
```

## prints {"mode":"copy"}: code

```
@media (--m){:--h{b:c}}@custom-media --m (min-width:1pxcustom-selector :--h h1;
```
