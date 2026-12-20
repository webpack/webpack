## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] whitespace[17,18] at-keyword[18,25|19,25] whitespace[25,26] string[26,35|27,34] semicolon[35,36] whitespace[36,37] at-keyword[37,44|38,44] whitespace[44,45] string[45,54|46,53] semicolon[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: AtRule[0,16] name="CHARSET" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
  rules[1]: AtRule[18,35] name="imPORT" name[19,25]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: String[26,35] value="foo.css" value[27,34]
  rules[2]: AtRule[37,54] name="import" name[38,44]
    prelude[0]: Whitespace[44,45] value=" "
    prelude[1]: String[45,54] value="bar.css" value[46,53]
```

## prints {"mode":"beautify"}: code

```
@CHARSET 'utf-8';
@import "foo.css";
@import "bar.css";

```

## prints {"mode":"minify"}: code

```
@import "foo.css";@import "bar.css";
```

## prints {"mode":"copy"}: code

```
@CHARSET 'utf-8';
@imPORT 'foo.css';
@import 'bar.css';
```
