## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,17|12,16] whitespace[17,18] function[18,24|18,23] whitespace[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] right-parenthesis[29,30] semicolon[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,30] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,17] value="test" value[12,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Function[18,30] name="layer" name[18,23]
      value[0]: Whitespace[24,25] value=" "
      value[1]: Dimension[25,28] name="px" value=2 integer name[26,28] value[25,26]
      value[2]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
@import url(test) layer( 2px );

```

## prints {"mode":"minify"}: code

```
@import url(test) layer(2px);
```

## prints {"mode":"copy"}: code

```
@import url(test) layer( 2px );
```
