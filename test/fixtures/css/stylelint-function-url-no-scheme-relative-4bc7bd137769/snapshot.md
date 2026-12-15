## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,45|13,44] right-parenthesis[45,46] semicolon[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,46] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,46] name="url" name[8,11]
      value: String[12,45] value="https://www.example.org/foo.css" value[13,44]
```

## prints {"mode":"beautify"}: code

```
@import url("https://www.example.org/foo.css");

```

## prints {"mode":"minify"}: code

```
@import url(https://www.example.org/foo.css);
```

## prints {"mode":"copy"}: code

```
@import url('https://www.example.org/foo.css');
```
