## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] url[16,38|20,37] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="background" name[4,14] value[16,38]
      value: Url[16,38] value="//foo.com/bar.png" value[20,37]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(//foo.com/bar.png);
}

```

## prints {"mode":"minify"}: code

```
a{background:url(//foo.com/bar.png)}
```

## prints {"mode":"copy"}: code

```
a { background: url(//foo.com/bar.png) }
```
