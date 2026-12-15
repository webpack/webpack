## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] ident[21,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="list-style-type" name[4,19] value[21,43]
      value: Ident[21,43] value="-moz-ethiopic-halehame"
```

## prints {"mode":"beautify"}: code

```
a {
  list-style-type: -moz-ethiopic-halehame;
}

```

## prints {"mode":"minify"}: code

```
a{list-style-type:-moz-ethiopic-halehame}
```

## prints {"mode":"copy"}: code

```
a { list-style-type: -moz-ethiopic-halehame; }
```
