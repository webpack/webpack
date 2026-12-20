## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,21|13,20] right-parenthesis[21,22] whitespace[22,23] ident[23,28] comma[28,29] whitespace[29,30] ident[30,36] semicolon[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,36] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,22] name="url" name[8,11]
      value: String[12,21] value="foo.css" value[13,20]
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: Ident[23,28] value="print"
    prelude[4]: Comma[28,29] value=","
    prelude[5]: Whitespace[29,30] value=" "
    prelude[6]: Ident[30,36] value="screen"
```

## prints {"mode":"beautify"}: code

```
@import url("foo.css") print, screen;

```

## prints {"mode":"minify"}: code

```
@import url(foo.css) print,screen;
```

## prints {"mode":"copy"}: code

```
@import url('foo.css') print, screen;
```
