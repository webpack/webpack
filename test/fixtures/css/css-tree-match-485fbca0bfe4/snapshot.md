## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] delim[5,6] ident[6,8] right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="p" name[2,3] value[4,8]
      value[0]: Ident[4,5] value="U"
      value[1]: Delim[5,6] value="+"
      value[2]: Ident[6,8] value="A5"
```

## prints {"mode":"beautify"}: code

```
a {
  p: U+A5;
}

```

## prints {"mode":"minify"}: code

```
a{p:U+A5}
```

## prints {"mode":"copy"}: code

```
a{p:U+A5}
```
