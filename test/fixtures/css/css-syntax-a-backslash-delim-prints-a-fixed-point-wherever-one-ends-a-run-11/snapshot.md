## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] warning[11,12]:invalid-escape delim[11,12] whitespace[12,13] delim[13,14] ident[14,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="color" important name[2,7] value[8,12]
      value[0]: Ident[8,11] value="red"
      value[1]: Delim[11,12] value="�"
```

## parses: errors

```
warning[11,12]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a {
  color: red \
 !important;
}

```

## prints {"mode":"minify"}: code

```
a{color:red \
!important}
```

## prints {"mode":"copy"}: code

```
a{color:red\
!important}
```
