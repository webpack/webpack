## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,34|26,33] comma[34,35] whitespace[35,36] url[36,48|40,47] comma[48,49] whitespace[49,50] function[50,54|50,53] whitespace[54,55] string[55,64|56,63] whitespace[64,65] right-parenthesis[65,66] semicolon[66,67] whitespace[67,68] right-curly-bracket[68,69] end=69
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
      value[3]: Url[36,48] value="bar.css" value[40,47]
      value[4]: Comma[48,49] value=","
      value[5]: Whitespace[49,50] value=" "
      value[6]: Function[50,66] name="url" name[50,53]
        value[0]: Whitespace[54,55] value=" "
        value[1]: String[55,64] value="baz.css" value[56,63]
        value[2]: Whitespace[64,65] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(foo.css), url(bar.css), url("baz.css");
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(foo.css),url(bar.css),url(baz.css)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url(foo.css), url(bar.css), url( 'baz.css' ); }
```
