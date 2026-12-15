## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="stroke-width" name[2,14] value[15,16]
      value: Number[15,16] value=2 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  stroke-width: 2;
}

```

## prints {"mode":"minify"}: code

```
a{stroke-width:2}
```

## prints {"mode":"copy"}: code

```
a{stroke-width:2}
```
