## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] whitespace[17,18] at-keyword[18,25|19,25] whitespace[25,26] url[26,36|30,35] semicolon[36,37] whitespace[37,39] at-keyword[39,46|40,46] whitespace[46,47] url[47,57|51,56] semicolon[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="UTF-8" value[10,15]
  rules[1]: AtRule[18,36] name="import" name[19,25]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: Url[26,36] value="x.css" value[30,35]
  rules[2]: AtRule[39,57] name="import" name[40,46]
    prelude[0]: Whitespace[46,47] value=" "
    prelude[1]: Url[47,57] value="y.css" value[51,56]
```

## prints {"mode":"beautify"}: code

```
@charset "UTF-8";
@import url(x.css);

@import url(y.css);

```

## prints {"mode":"minify"}: code

```
@import url(x.css);@import url(y.css);
```

## prints {"mode":"copy"}: code

```
@charset "UTF-8";
@import url(x.css);

@import url(y.css);
```
