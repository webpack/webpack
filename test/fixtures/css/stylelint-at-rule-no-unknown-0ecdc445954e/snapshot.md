## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,27|13,26] right-parenthesis[27,28] whitespace[28,29] ident[29,34] semicolon[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,34] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,28] name="url" name[8,11]
      value: String[12,27] value="fineprint.css" value[13,26]
    prelude[2]: Whitespace[28,29] value=" "
    prelude[3]: Ident[29,34] value="print"
```

## prints {"mode":"beautify"}: code

```
@import url("fineprint.css") print;

```

## prints {"mode":"minify"}: code

```
@import url(fineprint.css) print;
```

## prints {"mode":"copy"}: code

```
@import url("fineprint.css") print;
```
