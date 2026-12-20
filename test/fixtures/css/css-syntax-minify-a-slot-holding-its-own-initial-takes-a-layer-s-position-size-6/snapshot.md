## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] url[7,17|11,16] whitespace[17,18] ident[18,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="mask" name[2,6] value[7,28]
      value[0]: Url[7,17] value="a.svg" value[11,16]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,28] value="border-box"
```

## prints {"mode":"beautify"}: code

```
a {
  mask: url(a.svg) border-box;
}

```

## prints {"mode":"minify"}: code

```
a{mask:url(a.svg)}
```

## prints {"mode":"copy"}: code

```
a{mask:url(a.svg) border-box}
```
