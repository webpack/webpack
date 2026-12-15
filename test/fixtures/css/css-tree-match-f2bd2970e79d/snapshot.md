## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,13|9,11|11,13]integer right-parenthesis[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="p" name[2,3] value[4,14]
      value: Function[4,14] name="sign" name[4,8]
        value: Dimension[9,13] name="px" value=-1 integer name[11,13] value[9,11]
```

## prints {"mode":"beautify"}: code

```
a {
  p: sign(-1px);
}

```

## prints {"mode":"minify"}: code

```
a{p:calc(-1)}
```

## prints {"mode":"copy"}: code

```
a{p:sign(-1px)}
```
