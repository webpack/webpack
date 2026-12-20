## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,16] colon[16,17] whitespace[17,18] function[18,22|18,21] string[22,34|23,33] right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="font-face" name[1,10] block[11,38]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,35] name="src" name[13,16] value[18,35]
      value: Function[18,35] name="url" name[18,21]
        value: String[22,34] value="font.woff2" value[23,33]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  src: url("font.woff2");
}

```

## prints {"mode":"minify"}: code

```
@font-face{src:url(font.woff2)}
```

## prints {"mode":"copy"}: code

```
@font-face { src: url("font.woff2"); }
```
