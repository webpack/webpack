## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] number[7,8]integer semicolon[8,9] semicolon[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[2,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,8] name="top" name[3,6] value[7,8]
      value: Number[7,8] value=0 integer value[7,8]
```

## prints {"mode":"beautify"}: code

```
.a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{top:0}
```

## prints {"mode":"copy"}: code

```
.a{top:0;;}
```
