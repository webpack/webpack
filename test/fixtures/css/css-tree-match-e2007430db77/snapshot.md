## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,10|4,5|5,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value: Dimension[4,10] name="dvmin" value=1 integer name[5,10] value[4,5]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1dvmin;
}

```

## prints {"mode":"minify"}: code

```
a{p:1dvmin}
```

## prints {"mode":"copy"}: code

```
a{p:1dvmin}
```
