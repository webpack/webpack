## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] delim[4,5] number[5,7]integer right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="p" name[2,3] value[4,7]
      value[0]: Delim[4,5] value="-"
      value[1]: Number[5,7] value=2 integer value[5,7]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -+2;
}

```

## prints {"mode":"minify"}: code

```
a{p:-/**/2}
```

## prints {"mode":"copy"}: code

```
a{p:-+2}
```
