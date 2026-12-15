## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,10] whitespace[10,11] warning[11,12]:invalid-escape delim[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="color" name[2,7] value[8,12]
      value[0]: Ident[8,10] value="re"
      value[1]: Whitespace[10,11] value=" "
      value[2]: Delim[11,12] value="�"
```

## parses: errors

```
warning[11,12]:invalid-escape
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
a{color:re \
}
```
