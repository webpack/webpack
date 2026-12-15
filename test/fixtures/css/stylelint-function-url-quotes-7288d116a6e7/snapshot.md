## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] whitespace[26,27] string[27,36|28,35] whitespace[36,37] right-parenthesis[37,38] comma[38,39] whitespace[39,40] url[40,52|44,51] comma[52,53] whitespace[53,54] url[54,66|58,65] semicolon[66,67] whitespace[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: QualifiedRule[0,69] block[2,69]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,66] name="background-image" name[4,20] value[22,66]
      value[0]: Function[22,38] name="url" name[22,25]
        value[0]: Whitespace[26,27] value=" "
        value[1]: String[27,36] value="foo.css" value[28,35]
        value[2]: Whitespace[36,37] value=" "
      value[1]: Comma[38,39] value=","
      value[2]: Whitespace[39,40] value=" "
      value[3]: Url[40,52] value="bar.css" value[44,51]
      value[4]: Comma[52,53] value=","
      value[5]: Whitespace[53,54] value=" "
      value[6]: Url[54,66] value="baz.css" value[58,65]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url("foo.css"), url(bar.css), url(baz.css);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(foo.css),url(bar.css),url(baz.css)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url( 'foo.css' ), url(bar.css), url(baz.css); }
```
