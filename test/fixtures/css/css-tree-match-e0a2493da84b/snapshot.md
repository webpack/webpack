## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,13|9,10|10,13]integer right-parenthesis[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value: Function[4,14] name="sqrt" name[4,8]
        value: Dimension[9,13] name="rad" value=1 integer name[10,13] value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  p: sqrt(1rad);
}

```

## prints {"mode":"minify"}: code

```
a{p:sqrt(1rad)}
```

## prints {"mode":"copy"}: code

```
a{p:sqrt(1rad)}
```
