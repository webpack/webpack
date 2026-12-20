## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] url[4,18|8,17] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Url[4,18] value="#gradient" value[8,17]
```

## prints {"mode":"beautify"}: code

```
a {
  x: url(#gradient);
}

```

## prints {"mode":"minify"}: code

```
a{x:url(#gradient)}
```

## prints {"mode":"copy"}: code

```
a{x:url(#gradient)}
```
