## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] whitespace[17,18] at-keyword[18,25|19,25] whitespace[25,26] url[26,36|30,35] semicolon[36,37] whitespace[37,38] comment[38,51|40,49|38,40]/* whitespace[51,52] at-keyword[52,59|53,59] whitespace[59,60] url[60,70|64,69] semicolon[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="UTF-8" value[10,15]
  rules[1]: AtRule[18,36] name="import" name[19,25]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: Url[26,36] value="x.css" value[30,35]
  rules[2]: AtRule[52,70] name="import" name[53,59]
    prelude[0]: Whitespace[59,60] value=" "
    prelude[1]: Url[60,70] value="y.css" value[64,69]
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
