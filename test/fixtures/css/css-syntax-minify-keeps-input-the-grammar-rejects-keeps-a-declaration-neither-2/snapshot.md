## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] ident[13,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
```

## parses: errors

```
warning[19,20]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  *zoom: 1;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;*zoom:1}
```

## prints {"mode":"copy"}: code

```
a{color:red;*zoom:1}
```
