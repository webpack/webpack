## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] whitespace[20,21] comment[21,36|23,34|21,23]/* whitespace[36,37] ident[37,39] semicolon[39,40] whitespace[40,41] at-keyword[41,48|42,48] whitespace[48,49] string[49,56|50,55] whitespace[56,57] ident[57,59] whitespace[59,60] comment[60,75|62,73|60,62]/* semicolon[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules[0]: AtRule[0,39] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: Whitespace[36,37] value=" "
    prelude[4]: Ident[37,39] value="tv"
  rules[1]: AtRule[41,75] name="import" name[42,48]
    prelude[0]: Whitespace[48,49] value=" "
    prelude[1]: String[49,56] value="a.css" value[50,55]
    prelude[2]: Whitespace[56,57] value=" "
    prelude[3]: Ident[57,59] value="tv"
    prelude[4]: Whitespace[59,60] value=" "
```

## prints {"mode":"beautify"}: code

```
@import url("a.css") /* a comment */ tv;
@import "a.css" tv /* a comment */;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) tv;@import "a.css" tv;
```

## prints {"mode":"copy"}: code

```
@import url('a.css') /* a comment */ tv; @import 'a.css' tv /* a comment */;
```
