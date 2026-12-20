## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,28|20,27] comma[28,29] whitespace[29,30] url[30,42|34,41] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="background" name[4,14] value[16,42]
      value[0]: Url[16,28] value="img.gif" value[20,27]
      value[1]: Comma[28,29] value=","
      value[2]: Whitespace[29,30] value=" "
      value[3]: Url[30,42] value="img.gif" value[34,41]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(img.gif), url(img.gif);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(img.gif),url(img.gif)}
```

## prints {"mode":"copy"}: code

```
a { background: url(img.gif), url(img.gif); }
```
