## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,8|4,7|7,8]number whitespace[8,9] delim[9,10] whitespace[10,11] number[11,12]integer right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value[0]: Dimension[4,8] name="n" value=1.2 name[7,8] value[4,7]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Delim[9,10] value="+"
      value[3]: Whitespace[10,11] value=" "
      value[4]: Number[11,12] value=1 integer value[11,12]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1.2n + 1;
}

```

## prints {"mode":"minify"}: code

```
a{p:1.2n+ 1}
```

## prints {"mode":"copy"}: code

```
a{p:1.2n + 1}
```
