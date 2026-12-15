## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] dimension[8,13|8,9|9,13]integer right-parenthesis[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value: Function[4,14] name="log" name[4,7]
        value: Dimension[8,13] name="grad" value=1 integer name[9,13] value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: log(1grad);
}

```

## prints {"mode":"minify"}: code

```
a{p:log(1grad)}
```

## prints {"mode":"copy"}: code

```
a{p:log(1grad)}
```
