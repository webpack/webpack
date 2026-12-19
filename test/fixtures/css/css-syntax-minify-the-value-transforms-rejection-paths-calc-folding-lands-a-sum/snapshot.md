## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,11|9,10|10,11]integer delim[11,12] number[12,13]integer right-parenthesis[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="x" name[2,3] value[4,14]
      value: Function[4,14] name="calc" name[4,8]
        value[0]: Dimension[9,11] name="q" value=1 integer name[10,11] value[9,10]
        value[1]: Delim[11,12] value="*"
        value[2]: Number[12,13] value=4 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1Q * 4);
}

```

## prints {"mode":"minify"}: code

```
a{x:4Q}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1q*4)}
```
