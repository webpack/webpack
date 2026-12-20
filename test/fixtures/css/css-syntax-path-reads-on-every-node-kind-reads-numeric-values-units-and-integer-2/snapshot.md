## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] error[6,7]:eof-in-escape dimension[4,7|4,5|5,7]integer end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[1,7]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="b" name[2,3] value[4,7]
      value: Dimension[4,7] name="p�" value=1 integer name[5,7] value[4,5]
```

## parses: errors

```
error[6,7]:eof-in-escape
```

## prints {"mode":"beautify"}: code

```
a {
  b: 1p�;
}

```

## prints {"mode":"minify"}: code

```
a{b:1p�}
```

## prints {"visit":{"types":["Dimension"],"fields":["name"],"exit":false}}: visits

```
Dimension[4,7] name="p�"
```

## prints {"mode":"copy"}: code

```
a{b:1p\
```
