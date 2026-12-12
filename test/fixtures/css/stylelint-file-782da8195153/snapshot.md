## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,37|13,36] right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,38] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,38] name="url" name[8,11]
      value: String[12,37] value="./tokens/animations.css" value[13,36]
```

## prints {"mode":"beautify"}: code

```
@import url("./tokens/animations.css");
```

## prints {"mode":"minify"}: code

```
@import url(./tokens/animations.css);
```

## prints {"mode":"copy"}: code

```
@import url("./tokens/animations.css");

```
