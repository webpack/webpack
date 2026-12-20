## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] left-parenthesis[19,20] ident[20,25] delim[25,26] delim[26,27] dimension[27,32|27,30|30,32]integer right-parenthesis[32,33] semicolon[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,33] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: SimpleBlock[19,33] value="("
      value[0]: Ident[20,25] value="width"
      value[1]: Delim[25,26] value=">"
      value[2]: Delim[26,27] value="="
      value[3]: Dimension[27,32] name="px" value=400 integer name[30,32] value[27,30]
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) (width>=400px);

```

## prints {"mode":"minify","environment":{"browsers":["chrome 90"]},"transforms":{}}: code

```
@import url(a.css) (min-width:400px);
```

## prints {"mode":"minify"}: code

```
@import url(a.css) (width>=400px);
```

## prints {"mode":"copy"}: code

```
@import url(a.css) (width>=400px);
```
