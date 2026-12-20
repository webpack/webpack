## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,23|13,22] ident[23,25] whitespace[25,26] ident[26,30] comma[30,31] ident[31,34] comma[34,35] ident[35,39] right-parenthesis[39,40] whitespace[40,41] url[41,47|45,46] whitespace[47,48] ident[48,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[1,58]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,57] name="background" name[2,12] value[13,57]
      value[0]: Function[13,40] name="color-mix" name[13,22]
        value[0]: Ident[23,25] value="in"
        value[1]: Whitespace[25,26] value=" "
        value[2]: Ident[26,30] value="srgb"
        value[3]: Comma[30,31] value=","
        value[4]: Ident[31,34] value="red"
        value[5]: Comma[34,35] value=","
        value[6]: Ident[35,39] value="blue"
      value[1]: Whitespace[40,41] value=" "
      value[2]: Url[41,47] value="x" value[45,46]
      value[3]: Whitespace[47,48] value=" "
      value[4]: Ident[48,57] value="no-repeat"
```

## prints {"mode":"beautify"}: code

```
a {
  background: color-mix(in srgb, red, blue) url(x) no-repeat;
}

```

## prints {"mode":"minify"}: code

```
a{background:color(srgb .5 0 .5)url(x)no-repeat}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 100","chrome 140"]}}: code

```
a{background:#7f007f url(x)no-repeat;background:color-mix(in srgb,red,blue)url(x)no-repeat}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11","chrome 140"]}}: code

```
a{background:#7f007f url(x) no-repeat;background:color-mix(in srgb,red,blue) url(x) no-repeat}
```

## prints {"mode":"copy"}: code

```
a{background:color-mix(in srgb,red,blue) url(x) no-repeat}
```
