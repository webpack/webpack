## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,3] delim[3,4] ident[4,5] whitespace[5,6] warning[6,7]:invalid-escape delim[6,7] whitespace[7,8] right-square-bracket[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,9] value="["
      value[0]: Ident[2,3] value="x"
      value[1]: Delim[3,4] value="="
      value[2]: Ident[4,5] value="y"
      value[3]: Whitespace[5,6] value=" "
      value[4]: Delim[6,7] value="�"
      value[5]: Whitespace[7,8] value="\n"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## parses: errors

```
warning[6,7]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a[x=y \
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
a[x=y \
]{color:red}
```
