## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,21|13,20] whitespace[21,22] comment[22,35|24,33|22,24]/* right-parenthesis[35,36] whitespace[36,37] ident[37,42] semicolon[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,42] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,36] name="url" name[8,11]
      value[0]: String[12,21] value="foo.css" value[13,20]
      value[1]: Whitespace[21,22] value=" "
    prelude[2]: Whitespace[36,37] value=" "
    prelude[3]: Ident[37,42] value="print"
```

## prints {"mode":"beautify"}: code

```
@import url("foo.css" /* comment */) print;

```

## prints {"mode":"minify"}: code

```
@import url(foo.css) print;
```

## prints {"mode":"copy"}: code

```
@import url('foo.css' /* comment */) print;
```
