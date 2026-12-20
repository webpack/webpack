## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] ident[9,11] delim[11,12] dimension[12,17|12,15|15,17]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Function[4,18] name="calc" name[4,8]
        value[0]: Ident[9,11] value="pi"
        value[1]: Delim[11,12] value="*"
        value[2]: Dimension[12,17] name="px" value=100 integer name[15,17] value[12,15]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(pi * 100px);
}

```

## prints {"mode":"minify"}: code

```
a{x:314.1592654px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(pi*100px)}
```
