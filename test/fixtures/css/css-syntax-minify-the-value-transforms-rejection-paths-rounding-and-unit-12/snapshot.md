## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,28|19,27] ident[28,33] colon[33,34] function[34,39|34,38] number[39,40]integer comma[40,41] number[41,42]integer comma[42,43] number[43,44]integer comma[44,45] number[45,47]number right-parenthesis[47,48] right-parenthesis[48,49] semicolon[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,49] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,49] name="supports" name[19,27]
      value[0]: Ident[28,33] value="color"
      value[1]: Colon[33,34] value=":"
      value[2]: Function[34,48] name="rgba" name[34,38]
        value[0]: Number[39,40] value=0 integer value[39,40]
        value[1]: Comma[40,41] value=","
        value[2]: Number[41,42] value=0 integer value[41,42]
        value[3]: Comma[42,43] value=","
        value[4]: Number[43,44] value=0 integer value[43,44]
        value[5]: Comma[44,45] value=","
        value[6]: Number[45,47] value=0.5 value[45,47]
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) supports(color: rgba(0,0,0,.5));

```

## prints {"mode":"minify"}: code

```
@import url(a.css) supports(color:rgba(0,0,0,.5));
```

## prints {"mode":"copy"}: code

```
@import url(a.css) supports(color:rgba(0,0,0,.5));
```
