## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,34|26,33] comma[34,35] whitespace[35,36] url[36,48|40,47] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="background-image" name[4,20] value[22,48]
      value[0]: Url[22,34] value="foo.css" value[26,33]
      value[1]: Comma[34,35] value=","
      value[2]: Whitespace[35,36] value=" "
      value[3]: Url[36,48] value="bar.css" value[40,47]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(foo.css), url(bar.css);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(foo.css),url(bar.css)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url(foo.css), url(bar.css); }
```
