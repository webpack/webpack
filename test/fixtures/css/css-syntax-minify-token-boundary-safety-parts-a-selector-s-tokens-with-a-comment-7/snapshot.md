## tokenizes: tokens

```
delim[0,1] ident[1,2] dimension[2,6|2,5|5,6]number left-curly-bracket[6,7] ident[7,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[6,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Dimension[2,6] name="m" value=0.5 name[5,6] value[2,5]
    declarations: Declaration[7,10] name="c" name[7,8] value[9,10]
      value: Number[9,10] value=1 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
.a+.5m {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
.a+.5m{c:1}
```

## prints {"mode":"copy"}: code

```
.a+.5m{c:1}
```
