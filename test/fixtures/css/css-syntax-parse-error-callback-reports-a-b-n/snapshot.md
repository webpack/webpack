## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] warning[4,5]:invalid-escape delim[4,5] whitespace[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,6] name="b" name[2,3] value[4,5]
      value: Delim[4,5] value="�"
```

## parses: errors

```
warning[4,5]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a {
  b: \
;
}

```

## prints {"mode":"minify"}: code

```
a{b:\
}
```

## prints {"mode":"copy"}: code

```
a{b:\
}
```
