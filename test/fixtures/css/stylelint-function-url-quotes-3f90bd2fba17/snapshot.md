## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] string[26,35|27,34] right-parenthesis[35,36] comma[36,37] whitespace[37,38] function[38,42|38,41] string[42,51|43,50] right-parenthesis[51,52] comma[52,53] whitespace[53,54] function[54,58|54,57] string[58,67|59,66] right-parenthesis[67,68] semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[2,71]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,68] name="background-image" name[4,20] value[22,68]
      value[0]: Function[22,36] name="url" name[22,25]
        value: String[26,35] value="foo.css" value[27,34]
      value[1]: Comma[36,37] value=","
      value[2]: Whitespace[37,38] value=" "
      value[3]: Function[38,52] name="url" name[38,41]
        value: String[42,51] value="bar.css" value[43,50]
      value[4]: Comma[52,53] value=","
      value[5]: Whitespace[53,54] value=" "
      value[6]: Function[54,68] name="url" name[54,57]
        value: String[58,67] value="baz.css" value[59,66]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url("foo.css"), url("bar.css"), url("baz.css");
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(foo.css),url(bar.css),url(baz.css)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url('foo.css'), url('bar.css'), url('baz.css'); }
```
