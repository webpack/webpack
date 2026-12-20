## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] dimension[8,12|8,9|9,12]integer right-parenthesis[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value: Function[4,13] name="pow" name[4,7]
        value: Dimension[8,12] name="deg" value=1 integer name[9,12] value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: pow(1deg);
}

```

## prints {"mode":"minify"}: code

```
a{p:pow(1deg)}
```

## prints {"mode":"copy"}: code

```
a{p:pow(1deg)}
```
