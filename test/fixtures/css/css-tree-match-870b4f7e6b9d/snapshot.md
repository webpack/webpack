## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,7|4,6|6,7]integer delim[7,8] whitespace[8,9] number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value[0]: Dimension[4,7] name="n" value=-2 integer name[6,7] value[4,6]
      value[1]: Delim[7,8] value="+"
      value[2]: Whitespace[8,9] value=" "
      value[3]: Number[9,10] value=1 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -2n+ 1;
}

```

## prints {"mode":"minify"}: code

```
a{p:-2n+ 1}
```

## prints {"mode":"copy"}: code

```
a{p:-2n+ 1}
```
