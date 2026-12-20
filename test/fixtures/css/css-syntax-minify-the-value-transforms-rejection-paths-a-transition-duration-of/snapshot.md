## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] ident[21,31] whitespace[31,32] dimension[32,34|32,33|33,34]integer right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="-webkit-transition" name[2,20] value[21,34]
      value[0]: Ident[21,31] value="visibility"
      value[1]: Whitespace[31,32] value=" "
      value[2]: Dimension[32,34] name="s" value=0 integer name[33,34] value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition: visibility 0s;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition:visibility}
```

## prints {"mode":"copy"}: code

```
a{-webkit-transition:visibility 0s}
```
