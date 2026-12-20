## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,52|20,51] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,52] name="background" name[4,14] value[16,52]
      value: Url[16,52] value="http://www.example.com/file.jpg" value[20,51]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(http://www.example.com/file.jpg);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(http://www.example.com/file.jpg)}
```

## prints {"mode":"copy"}: code

```
a { background: url(http://www.example.com/file.jpg); }
```
