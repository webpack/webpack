## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="x"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
```

## prints {"mode":"beautify"}: code

```
x {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
x{top:0}
```

## prints {"mode":"copy"}: code

```
x{top:0}
```
