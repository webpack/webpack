## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,34|26,33] comma[34,35] whitespace[35,36] function[36,40|36,39] whitespace[40,41] string[41,50|42,49] whitespace[50,51] right-parenthesis[51,52] comma[52,53] whitespace[53,54] url[54,66|58,65] semicolon[66,67] whitespace[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,69] block[2,69]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,66] name="background-image" name[4,20] value[22,66]
      value[0]: Url[22,34] value="foo.css" value[26,33]
      value[1]: Comma[34,35] value=","
      value[2]: Whitespace[35,36] value=" "
      value[3]: Function[36,52] name="url" name[36,39]
        value[0]: Whitespace[40,41] value=" "
        value[1]: String[41,50] value="bar.css" value[42,49]
        value[2]: Whitespace[50,51] value=" "
      value[4]: Comma[52,53] value=","
      value[5]: Whitespace[53,54] value=" "
      value[6]: Url[54,66] value="baz.css" value[58,65]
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
a { background-image: url(foo.css), url( 'bar.css' ), url(baz.css); }
```
