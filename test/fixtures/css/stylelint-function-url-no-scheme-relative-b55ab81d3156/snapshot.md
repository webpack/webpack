## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,24|13,23] right-parenthesis[24,25] semicolon[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,25] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,25] name="url" name[8,11]
      value: String[12,24] value="../foo.css" value[13,23]
```

## prints {"mode":"beautify"}: code

```
@import url("../foo.css");

```

## prints {"mode":"minify"}: code

```
@import url(../foo.css);
```

## prints {"mode":"copy"}: code

```
@import url('../foo.css');
```
