## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,30|13,29] right-parenthesis[30,31] semicolon[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,31] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,31] name="url" name[8,11]
      value: String[12,30] value="/path/to/foo.css" value[13,29]
```

## prints {"mode":"beautify"}: code

```
@import url("/path/to/foo.css");

```

## prints {"mode":"minify"}: code

```
@import url(/path/to/foo.css);
```

## prints {"mode":"copy"}: code

```
@import url('/path/to/foo.css');
```
