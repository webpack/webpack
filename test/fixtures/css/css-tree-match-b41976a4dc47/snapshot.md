## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,6|4,5|5,6]integer delim[6,7] whitespace[7,8] number[8,9]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,9]
      value[0]: Dimension[4,6] name="n" value=2 integer name[5,6] value[4,5]
      value[1]: Delim[6,7] value="+"
      value[2]: Whitespace[7,8] value=" "
      value[3]: Number[8,9] value=1 integer value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 2n+ 1;
}

```

## prints {"mode":"minify"}: code

```
a{p:2n+ 1}
```

## prints {"mode":"copy"}: code

```
a{p:2n+ 1}
```
