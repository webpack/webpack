## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] string[5,14|6,13] semicolon[14,15] whitespace[15,16] at-keyword[16,23|17,23] whitespace[23,24] string[24,33|25,32] semicolon[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: AtRule[0,14] name="baz" name[1,4]
    prelude[0]: Whitespace[4,5] value=" "
    prelude[1]: String[5,14] value="bar.css" value[6,13]
  rules[1]: AtRule[16,33] name="import" name[17,23]
    prelude[0]: Whitespace[23,24] value=" "
    prelude[1]: String[24,33] value="foo.css" value[25,32]
```

## prints {"mode":"beautify"}: code

```
@baz "bar.css";
@import "foo.css";

```

## prints {"mode":"minify"}: code

```
@baz "bar.css";@import "foo.css";
```

## prints {"mode":"copy"}: code

```
@baz 'bar.css';
@import 'foo.css';
```
