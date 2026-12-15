## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] ident[19,25] whitespace[25,26] ident[26,29] whitespace[29,30] left-parenthesis[30,31] ident[31,40] colon[40,41] whitespace[41,42] dimension[42,49|42,47|47,49]number right-parenthesis[49,50] comma[50,51] whitespace[51,52] ident[52,57] semicolon[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,57] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Ident[19,25] value="SCREEN"
    prelude[4]: Whitespace[25,26] value=" "
    prelude[5]: Ident[26,29] value="AND"
    prelude[6]: Whitespace[29,30] value=" "
    prelude[7]: SimpleBlock[30,50] value="("
      value[0]: Ident[31,40] value="MIN-WIDTH"
      value[1]: Colon[40,41] value=":"
      value[2]: Whitespace[41,42] value=" "
      value[3]: Dimension[42,49] name="PX" value=400 name[47,49] value[42,47]
    prelude[8]: Comma[50,51] value=","
    prelude[9]: Whitespace[51,52] value=" "
    prelude[10]: Ident[52,57] value="print"
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) screen and (min-width: 400px), print;

```

## prints {"mode":"minify"}: code

```
@import url(a.css) screen and (width>=400px),print;
```

## prints {"mode":"copy"}: code

```
@import url(a.css) SCREEN AND (MIN-WIDTH: 400.0PX), print;
```
