## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,8|4,5|5,8]integer whitespace[8,9] ident[9,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value[0]: Dimension[4,8] name="deg" value=1 integer name[5,8] value[4,5]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,14] value="small"
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1deg small;
}

```

## prints {"mode":"minify"}: code

```
a{p:1deg small}
```

## prints {"mode":"copy"}: code

```
a{p:1deg small}
```
