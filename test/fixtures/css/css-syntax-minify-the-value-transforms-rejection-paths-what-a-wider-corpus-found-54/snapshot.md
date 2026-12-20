## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[2,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,10] name="inset" name[3,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
.a {
  inset: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{inset:0}
```

## prints {"mode":"copy"}: code

```
.a{inset:0}
```
