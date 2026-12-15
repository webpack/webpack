## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,49|20,48] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="background" name[4,14] value[16,49]
      value: Url[16,49] value="https://example.com/file.jpg" value[20,48]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(https://example.com/file.jpg);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(https://example.com/file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url(https://example.com/file.jpg); }
```
