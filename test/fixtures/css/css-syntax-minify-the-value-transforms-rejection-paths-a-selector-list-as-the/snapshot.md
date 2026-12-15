## tokenizes: tokens

```
delim[0,1] ident[1,2] comma[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[5,12]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Comma[2,3] value=","
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="a"
    declarations: Declaration[6,11] name="top" name[6,9] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
.a,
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
.a,.a{top:0}
```
