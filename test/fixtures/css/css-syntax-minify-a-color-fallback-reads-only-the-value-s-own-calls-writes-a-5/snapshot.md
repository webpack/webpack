## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] function[9,19|9,18] ident[19,21] whitespace[21,22] ident[22,26] comma[26,27] ident[27,30] comma[30,31] ident[31,35] right-parenthesis[35,36] semicolon[36,37] ident[37,47] colon[47,48] bad-url[48,81] whitespace[81,82] string[82,85|83,84] right-parenthesis[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[2,87]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,36] name="color" name[3,8] value[9,36]
      value: Function[9,36] name="color-mix" name[9,18]
        value[0]: Ident[19,21] value="in"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Ident[22,26] value="srgb"
        value[3]: Comma[26,27] value=","
        value[4]: Ident[27,30] value="red"
        value[5]: Comma[30,31] value=","
        value[6]: Ident[31,35] value="blue"
    declarations[1]: Declaration[37,86] name="background" name[37,47] value[48,86]
      value[0]: BadUrl[48,81] value="url(x color-mix(in srgb,red,blue)"
      value[1]: Whitespace[81,82] value=" "
      value[2]: String[82,85] value="a" value[83,84]
      value[3]: RightParenthesis[85,86] value=")"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: color-mix(in srgb, red, blue);
  background: url(x color-mix(in srgb,red,blue) "a");
}

```

## prints {"mode":"minify"}: code

```
.a{color:color(srgb .5 0 .5);background:url(x color-mix(in srgb,red,blue)"a")}
```

## prints {"mode":"copy"}: code

```
.a{color:color-mix(in srgb,red,blue);background:url(x color-mix(in srgb,red,blue) "a")}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
.a{color:#7f007f;color:color-mix(in srgb,red,blue);background:url(x color-mix(in srgb,red,blue) "a")}
```
