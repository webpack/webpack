## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] whitespace[12,13] string[13,22|14,21] whitespace[22,23] right-parenthesis[23,24] semicolon[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,24] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,24] name="url" name[8,11]
      value[0]: Whitespace[12,13] value=" "
      value[1]: String[13,22] value="foo.css" value[14,21]
      value[2]: Whitespace[22,23] value=" "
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
@import url( "foo.css" );
```
