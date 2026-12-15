## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,19|13,18] right-parenthesis[19,20] semicolon[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,20] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,20] name="url" name[8,11]
      value: String[12,19] value="a.css" value[13,18]
```

## prints {"mode":"beautify"}: code

```
@import url("a.css");

```

## prints {"mode":"minify"}: code

```
@import url(a.css);
```

## prints {"mode":"copy"}: code

```
@import url('a.css');
```
