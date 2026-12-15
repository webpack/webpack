## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,34|26,33] comma[34,35] whitespace[35,36] function[36,40|36,39] string[40,49|41,48] right-parenthesis[49,50] comma[50,51] whitespace[51,52] function[52,56|52,55] string[56,65|57,64] right-parenthesis[65,66] semicolon[66,67] whitespace[67,68] right-curly-bracket[68,69] end=69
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
      value[3]: Function[36,50] name="url" name[36,39]
        value: String[40,49] value="bar.css" value[41,48]
      value[4]: Comma[50,51] value=","
      value[5]: Whitespace[51,52] value=" "
      value[6]: Function[52,66] name="url" name[52,55]
        value: String[56,65] value="baz.css" value[57,64]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(foo.css), url("bar.css"), url("baz.css");
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(foo.css),url(bar.css),url(baz.css)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url(foo.css), url("bar.css"), url("baz.css"); }
```
