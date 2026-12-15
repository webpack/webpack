## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer delim[12,13] dimension[13,16|13,14|14,16]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="x" name[2,3] value[4,17]
      value: Function[4,17] name="calc" name[4,8]
        value[0]: Dimension[9,12] name="px" value=2 integer name[10,12] value[9,10]
        value[1]: Delim[12,13] value="*"
        value[2]: Dimension[13,16] name="px" value=3 integer name[14,16] value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(2px * 3px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(2px*3px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(2px*3px)}
```
