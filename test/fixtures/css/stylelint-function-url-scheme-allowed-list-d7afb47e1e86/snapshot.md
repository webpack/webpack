## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,48|20,47] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="background" name[4,14] value[16,48]
      value: Url[16,48] value="http://example.com/file.jpg" value[20,47]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(http://example.com/file.jpg);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(http://example.com/file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url(http://example.com/file.jpg); }
```
