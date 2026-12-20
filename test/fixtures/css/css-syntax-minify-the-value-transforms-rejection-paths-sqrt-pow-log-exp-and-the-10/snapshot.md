## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] ident[9,10] delim[10,11] dimension[11,16|11,14|14,16]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="x" name[2,3] value[4,17]
      value: Function[4,17] name="calc" name[4,8]
        value[0]: Ident[9,10] value="e"
        value[1]: Delim[10,11] value="*"
        value[2]: Dimension[11,16] name="px" value=100 integer name[14,16] value[11,14]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(e * 100px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(e*100px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(e*100px)}
```
