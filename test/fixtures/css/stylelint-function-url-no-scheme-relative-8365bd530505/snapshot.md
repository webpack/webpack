## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,44|13,43] right-parenthesis[44,45] semicolon[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,45] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,45] name="url" name[8,11]
      value: String[12,44] value="http://www.example.org/foo.css" value[13,43]
```

## prints {"mode":"beautify"}: code

```
@import url("http://www.example.org/foo.css");

```

## prints {"mode":"minify"}: code

```
@import url(http://www.example.org/foo.css);
```

## prints {"mode":"copy"}: code

```
@import url('http://www.example.org/foo.css');
```
