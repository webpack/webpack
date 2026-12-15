## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] url[18,28|22,27] semicolon[28,29] ident[29,45] colon[45,46] ident[46,50] semicolon[50,51] ident[51,70] colon[70,71] ident[71,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: QualifiedRule[0,78] block[1,78]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,28] name="list-style-type" name[2,17] value[18,28]
      value: Url[18,28] value="a.png" value[22,27]
    declarations[1]: Declaration[29,50] name="list-style-image" name[29,45] value[46,50]
      value: Ident[46,50] value="none"
    declarations[2]: Declaration[51,77] name="list-style-position" name[51,70] value[71,77]
      value: Ident[71,77] value="inside"
```

## prints {"mode":"beautify"}: code

```
a {
  list-style-type: url(a.png);
  list-style-image: none;
  list-style-position: inside;
}

```

## prints {"mode":"minify"}: code

```
a{list-style-type:url(a.png);list-style-image:none;list-style-position:inside}
```

## prints {"mode":"copy"}: code

```
a{list-style-type:url(a.png);list-style-image:none;list-style-position:inside}
```
