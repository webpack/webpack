## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,7|4,6|6,7]integer whitespace[7,8] delim[8,9] whitespace[9,10] number[10,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value[0]: Dimension[4,7] name="n" value=-2 integer name[6,7] value[4,6]
      value[1]: Whitespace[7,8] value=" "
      value[2]: Delim[8,9] value="-"
      value[3]: Whitespace[9,10] value=" "
      value[4]: Number[10,11] value=1 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -2n - 1;
}

```

## prints {"mode":"minify"}: code

```
a{p:-2n - 1}
```

## prints {"mode":"copy"}: code

```
a{p:-2n - 1}
```
