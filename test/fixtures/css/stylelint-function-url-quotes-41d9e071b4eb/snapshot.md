## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,21|13,20] right-parenthesis[21,22] semicolon[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,22] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,22] name="uRl" name[8,11]
      value: String[12,21] value="foo.css" value[13,20]
```

## prints {"mode":"beautify"}: code

```
@import url("foo.css");

```

## prints {"mode":"minify"}: code

```
@import url(foo.css);
```

## prints {"mode":"copy"}: code

```
@import uRl('foo.css');
```
