## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,10] warning[10,11]:invalid-escape delim[10,11] whitespace[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="color" name[2,7] value[8,11]
      value[0]: Ident[8,10] value="re"
      value[1]: Delim[10,11] value="�"
```

## parses: errors

```
warning[10,11]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a {
  color: re \
;
}

```

## prints {"mode":"minify"}: code

```
a{color:re \
}
```

## prints {"mode":"copy"}: code

```
a{color:re\
}
```
