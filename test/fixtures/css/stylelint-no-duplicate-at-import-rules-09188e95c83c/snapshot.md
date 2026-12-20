## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] semicolon[15,16] whitespace[16,17] at-keyword[17,24|18,24] whitespace[24,25] string[25,32|26,31] semicolon[32,33] whitespace[33,34] at-keyword[34,41|35,41] whitespace[41,42] url[42,52|46,51] semicolon[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: AtRule[0,15] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
  rules[1]: AtRule[17,32] name="import" name[18,24]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: String[25,32] value="b.css" value[26,31]
  rules[2]: AtRule[34,52] name="import" name[35,41]
    prelude[0]: Whitespace[41,42] value=" "
    prelude[1]: Url[42,52] value="a.css" value[46,51]
```

## prints {"mode":"beautify"}: code

```
@import "a.css";
@import "b.css";
@import url(a.css);

```

## prints {"mode":"minify"}: code

```
@import "a.css";@import "b.css";@import url(a.css);
```

## prints {"mode":"copy"}: code

```
@import "a.css"; @import 'b.css'; @import url(a.css);
```
