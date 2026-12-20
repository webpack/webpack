## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,28|19,27] left-parenthesis[28,29] ident[29,34] colon[34,35] function[35,40|35,39] number[40,41]integer comma[41,42] number[42,43]integer comma[43,44] number[44,45]integer comma[45,46] number[46,48]number right-parenthesis[48,49] right-parenthesis[49,50] right-parenthesis[50,51] semicolon[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,51] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,51] name="supports" name[19,27]
      value: SimpleBlock[28,50] value="("
        value[0]: Ident[29,34] value="color"
        value[1]: Colon[34,35] value=":"
        value[2]: Function[35,49] name="rgba" name[35,39]
          value[0]: Number[40,41] value=0 integer value[40,41]
          value[1]: Comma[41,42] value=","
          value[2]: Number[42,43] value=0 integer value[42,43]
          value[3]: Comma[43,44] value=","
          value[4]: Number[44,45] value=0 integer value[44,45]
          value[5]: Comma[45,46] value=","
          value[6]: Number[46,48] value=0.5 value[46,48]
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) supports((color: rgba(0,0,0,.5)));

```

## prints {"mode":"minify"}: code

```
@import url(a.css) supports((color:rgba(0,0,0,.5)));
```

## prints {"mode":"copy"}: code

```
@import url(a.css) supports((color:rgba(0,0,0,.5)));
```
