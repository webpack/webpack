## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] url[7,17|11,16] ident[17,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="mask" name[2,6] value[7,21]
      value[0]: Url[7,17] value="a.svg" value[11,16]
      value[1]: Ident[17,21] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  mask: url(a.svg)none;
}

```

## prints {"mode":"minify"}: code

```
a{mask:url(a.svg)none}
```

## prints {"mode":"copy"}: code

```
a{mask:url(a.svg)none}
```
