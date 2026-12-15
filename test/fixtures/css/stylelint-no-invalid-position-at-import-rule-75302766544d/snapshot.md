## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] string[5,14|6,13] semicolon[14,15] whitespace[15,16] at-keyword[16,20|17,20] whitespace[20,21] string[21,30|22,29] semicolon[30,31] whitespace[31,32] at-keyword[32,39|33,39] whitespace[39,40] string[40,49|41,48] semicolon[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules[0]: AtRule[0,14] name="bar" name[1,4]
    prelude[0]: Whitespace[4,5] value=" "
    prelude[1]: String[5,14] value="bar.css" value[6,13]
  rules[1]: AtRule[16,30] name="baz" name[17,20]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: String[21,30] value="bar.css" value[22,29]
  rules[2]: AtRule[32,49] name="import" name[33,39]
    prelude[0]: Whitespace[39,40] value=" "
    prelude[1]: String[40,49] value="foo.css" value[41,48]
```

## prints {"mode":"beautify"}: code

```
@bar "bar.css";
@baz "bar.css";
@import "foo.css";

```

## prints {"mode":"minify"}: code

```
@bar "bar.css";@baz "bar.css";@import "foo.css";
```

## prints {"mode":"copy"}: code

```
@bar 'bar.css';
@baz 'bar.css';
@import 'foo.css';
```
