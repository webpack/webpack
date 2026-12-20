## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value: Ident[4,12] value="-foo-bar"
```

## prints {"mode":"beautify"}: code

```
a {
  p: -foo-bar;
}

```

## prints {"mode":"minify"}: code

```
a{p:-foo-bar}
```

## prints {"mode":"copy"}: code

```
a{p:-foo-bar}
```
