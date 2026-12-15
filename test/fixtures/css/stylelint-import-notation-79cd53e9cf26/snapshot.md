## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,21|13,20] right-parenthesis[21,22] whitespace[22,23] ident[23,28] semicolon[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,28] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,22] name="url" name[8,11]
      value: String[12,21] value="foo.css" value[13,20]
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: Ident[23,28] value="print"
```

## prints {"mode":"beautify"}: code

```
@import url("foo.css") print;

```

## prints {"mode":"minify"}: code

```
@import url(foo.css) print;
```

## prints {"mode":"copy"}: code

```
@import url('foo.css') print;
```
