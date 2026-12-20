## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,14|13,13] right-parenthesis[14,15] semicolon[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,15] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,15] name="url" name[8,11]
      value: String[12,14] value[13,13]
```

## prints {"mode":"beautify"}: code

```
@import url("");

```

## prints {"mode":"minify"}: code

```
@import url();
```

## prints {"mode":"copy"}: code

```
@import url("");
```
