## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,42|26,41] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="background-image" name[4,20] value[22,42]
      value: Url[22,42] value="./thing.png#000" value[26,41]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(./thing.png#000);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(./thing.png#000)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url(./thing.png#000); }
```
