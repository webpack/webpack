## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,6|4,5|5,6]integer whitespace[6,7] delim[7,8] whitespace[8,9] number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value[0]: Dimension[4,6] name="n" value=2 integer name[5,6] value[4,5]
      value[1]: Whitespace[6,7] value=" "
      value[2]: Delim[7,8] value="-"
      value[3]: Whitespace[8,9] value=" "
      value[4]: Number[9,10] value=1 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 2n - 1;
}

```

## prints {"mode":"minify"}: code

```
a{p:2n - 1}
```

## prints {"mode":"copy"}: code

```
a{p:2n - 1}
```
