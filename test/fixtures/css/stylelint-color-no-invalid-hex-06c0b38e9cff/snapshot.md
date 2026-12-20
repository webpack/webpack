## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] url[22,34|26,33] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="background-image" name[4,20] value[22,34]
      value: Url[22,34] value="x.svg#a" value[26,33]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: url(x.svg#a);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:url(x.svg#a)}
```

## prints {"mode":"copy"}: code

```
a { background-image: url(x.svg#a); }
```
