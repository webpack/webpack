## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,53|20,52] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,53] name="background" name[4,14] value[16,53]
      value: Url[16,53] value="HTTPS://www.example.com/file.jpg" value[20,52]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(HTTPS://www.example.com/file.jpg);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(HTTPS://www.example.com/file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url(HTTPS://www.example.com/file.jpg); }
```
