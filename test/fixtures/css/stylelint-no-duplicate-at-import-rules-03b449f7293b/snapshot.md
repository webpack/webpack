## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] semicolon[20,21] whitespace[21,22] at-keyword[22,29|23,29] whitespace[29,30] function[30,34|30,33] string[34,41|35,40] right-parenthesis[41,42] semicolon[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: AtRule[0,20] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
  rules[1]: AtRule[22,42] name="import" name[23,29]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Function[30,42] name="url" name[30,33]
      value: String[34,41] value="a.css" value[35,40]
```

## prints {"mode":"beautify"}: code

```
@import url("a.css");
@import url("a.css");

```

## prints {"mode":"minify"}: code

```
@import url(a.css);@import url(a.css);
```

## prints {"mode":"copy"}: code

```
@import url("a.css"); @import url("a.css");
```
