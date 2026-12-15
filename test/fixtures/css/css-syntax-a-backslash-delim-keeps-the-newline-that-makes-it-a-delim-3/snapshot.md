## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,3] delim[3,4] ident[4,5] warning[5,6]:invalid-escape delim[5,6] whitespace[6,7] right-square-bracket[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,8] value="["
      value[0]: Ident[2,3] value="x"
      value[1]: Delim[3,4] value="="
      value[2]: Ident[4,5] value="y"
      value[3]: Delim[5,6] value="�"
      value[4]: Whitespace[6,7] value="\n"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## parses: errors

```
warning[5,6]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a[x=y/**/\
] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a[x=y \
]{color:red}
```

## prints {"mode":"copy"}: code

```
a[x=y\
]{color:red}
```
