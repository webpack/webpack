## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] whitespace[11,12] warning[12,13]:invalid-escape delim[12,13] whitespace[13,14] delim[14,15] ident[15,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="color" important name[2,7] value[8,13]
      value[0]: Ident[8,11] value="red"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Delim[12,13] value="�"
```

## parses: errors

```
warning[12,13]:invalid-escape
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
a{color:red \
!important}
```
