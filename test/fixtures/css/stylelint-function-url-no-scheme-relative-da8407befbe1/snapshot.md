## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,39|13,38] right-parenthesis[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,40] name="url" name[8,11]
      value: String[12,39] value="//www.example.org/foo.css" value[13,38]
```

## prints {"mode":"beautify"}: code

```
@import url("//www.example.org/foo.css");

```

## prints {"mode":"minify"}: code

```
@import url(//www.example.org/foo.css);
```

## prints {"mode":"copy"}: code

```
@import url('//www.example.org/foo.css')
```
