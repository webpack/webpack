## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] semicolon[17,18] ident[18,37] colon[37,38] ident[38,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[1,45]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="list-style" name[2,12] value[13,17]
      value: Ident[13,17] value="disc"
    declarations[1]: Declaration[18,44] name="list-style-position" name[18,37] value[38,44]
      value: Ident[38,44] value="inside"
```

## prints {"mode":"beautify"}: code

```
a {
  list-style: disc;
  list-style-position: inside;
}

```

## prints {"mode":"minify"}: code

```
a{list-style:disc;list-style-position:inside}
```

## prints {"mode":"copy"}: code

```
a{list-style:disc;list-style-position:inside}
```
