## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,24] semicolon[24,25] ident[25,41] colon[41,42] url[42,52|46,51] semicolon[52,53] ident[53,72] colon[72,73] ident[73,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: QualifiedRule[0,80] block[1,80]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="list-style-type" name[2,17] value[18,24]
      value: Ident[18,24] value="square"
    declarations[1]: Declaration[25,52] name="list-style-image" name[25,41] value[42,52]
      value: Url[42,52] value="a.png" value[46,51]
    declarations[2]: Declaration[53,79] name="list-style-position" name[53,72] value[73,79]
      value: Ident[73,79] value="inside"
```

## prints {"mode":"beautify"}: code

```
a {
  list-style-type: square;
  list-style-image: url(a.png);
  list-style-position: inside;
}

```

## prints {"mode":"minify"}: code

```
a{list-style-type:square;list-style-image:url(a.png);list-style-position:inside}
```

## prints {"mode":"copy"}: code

```
a{list-style-type:square;list-style-image:url(a.png);list-style-position:inside}
```
