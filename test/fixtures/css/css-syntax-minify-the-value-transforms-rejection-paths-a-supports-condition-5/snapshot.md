## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] whitespace[18,19] function[19,28|19,27] function[28,37|28,36] ident[37,38] colon[38,39] function[39,49|39,48] whitespace[49,50] dimension[50,52|50,51|51,52]integer whitespace[52,53] delim[53,54] whitespace[54,55] number[55,56]integer whitespace[56,57] right-parenthesis[57,58] right-parenthesis[58,59] right-parenthesis[59,60] semicolon[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,60] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="a.css" value[12,17]
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: Function[19,60] name="SUPPORTS" name[19,27]
      value: Function[28,59] name="selector" name[28,36]
        value[0]: Ident[37,38] value="a"
        value[1]: Colon[38,39] value=":"
        value[2]: Function[39,58] name="NTH-CHILD" name[39,48]
          value[0]: Whitespace[49,50] value=" "
          value[1]: Dimension[50,52] name="n" value=2 integer name[51,52] value[50,51]
          value[2]: Whitespace[52,53] value=" "
          value[3]: Delim[53,54] value="+"
          value[4]: Whitespace[54,55] value=" "
          value[5]: Number[55,56] value=1 integer value[55,56]
          value[6]: Whitespace[56,57] value=" "
```

## prints {"mode":"beautify"}: code

```
@import url(a.css) supports(selector(a:NTH-CHILD(2n + 1)));

```

## prints {"mode":"minify"}: code

```
@import url(a.css) supports(selector(a:NTH-CHILD(2n+1)));
```

## prints {"mode":"copy"}: code

```
@import url(a.css) SUPPORTS(selector(a:NTH-CHILD( 2n + 1 )));
```
