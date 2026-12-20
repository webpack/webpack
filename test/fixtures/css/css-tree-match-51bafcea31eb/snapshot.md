## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,9|4,5|5,9]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,9]
      value: Dimension[4,9] name="RCAP" value=1 integer name[5,9] value[4,5]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1rcap;
}

```

## prints {"mode":"minify"}: code

```
a{p:1rcap}
```

## prints {"mode":"copy"}: code

```
a{p:1RCAP}
```
