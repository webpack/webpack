## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,44|20,43] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,44] name="background" name[4,14] value[16,44]
      value: Url[16,44] value="http://example.com:3000" value[20,43]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(http://example.com:3000);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(http://example.com:3000)}
```

## prints {"mode":"copy"}: code

```
a { background: url(http://example.com:3000); }
```
