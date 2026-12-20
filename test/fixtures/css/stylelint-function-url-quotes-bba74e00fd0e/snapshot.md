## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,34|26,33] comma[34,35] whitespace[35,36] function[36,40|36,39] string[40,49|41,48] right-parenthesis[49,50] comma[50,51] whitespace[51,52] url[52,64|56,63] semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,64] name="background-image" name[4,20] value[22,64]
      value[0]: Url[22,34] value="foo.css" value[26,33]
      value[1]: Comma[34,35] value=","
      value[2]: Whitespace[35,36] value=" "
      value[3]: Function[36,50] name="url" name[36,39]
        value: String[40,49] value="bar.css" value[41,48]
      value[4]: Comma[50,51] value=","
      value[5]: Whitespace[51,52] value=" "
      value[6]: Url[52,64] value="baz.css" value[56,63]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(foo.css), url("bar.css"), url(baz.css);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(foo.css),url(bar.css),url(baz.css)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url(foo.css), url('bar.css'), url(baz.css); }
```
