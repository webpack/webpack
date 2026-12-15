## tokenizes: tokens

```
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] url[15,26|19,25] semicolon[26,27] ident[27,38] colon[38,39] ident[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="font-face" name[1,10] block[10,41]
    declarations[0]: Declaration[11,26] name="src" name[11,14] value[15,26]
      value: Url[15,26] value="a.woff" value[19,25]
    declarations[1]: Declaration[27,40] name="font-family" name[27,38] value[39,40]
      value: Ident[39,40] value="a"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  src: url(a.woff);
  font-family: a;
}

```

## prints {"mode":"minify"}: code

```
@font-face{src:url(a.woff);font-family:a}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@font-face{src:url(a.woff);font-family:a}
```

## prints {"mode":"copy"}: code

```
@font-face{src:url(a.woff);font-family:a}
```
