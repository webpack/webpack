## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] dimension[15,18|15,16|16,18]integer right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="stroke-width" name[2,14] value[15,18]
      value: Dimension[15,18] name="em" value=2 integer name[16,18] value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  stroke-width: 2em;
}

```

## prints {"mode":"minify"}: code

```
a{stroke-width:2em}
```

## prints {"mode":"copy"}: code

```
a{stroke-width:2em}
```
