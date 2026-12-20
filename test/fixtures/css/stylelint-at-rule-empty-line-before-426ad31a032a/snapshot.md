## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] whitespace[17,19] at-keyword[19,26|20,26] whitespace[26,27] url[27,37|31,36] semicolon[37,38] whitespace[38,39] comment[39,52|41,50|39,41]/* whitespace[52,53] at-keyword[53,60|54,60] whitespace[60,61] url[61,71|65,70] semicolon[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="UTF-8" value[10,15]
  rules[1]: AtRule[19,37] name="import" name[20,26]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: Url[27,37] value="x.css" value[31,36]
  rules[2]: AtRule[53,71] name="import" name[54,60]
    prelude[0]: Whitespace[60,61] value=" "
    prelude[1]: Url[61,71] value="y.css" value[65,70]
```

## prints {"mode":"beautify"}: code

```
@charset "UTF-8";

@import url(x.css); /* comment */
@import url(y.css);

```

## prints {"mode":"minify"}: code

```
@import url(x.css);@import url(y.css);
```

## prints {"mode":"copy"}: code

```
@charset "UTF-8";

@import url(x.css); /* comment */
@import url(y.css);
```
