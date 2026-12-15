## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,38|26,37] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="background-image" name[4,20] value[22,38]
      value: Url[22,38] value="./black.png" value[26,37]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(./black.png);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(./black.png)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url(./black.png); }
```
