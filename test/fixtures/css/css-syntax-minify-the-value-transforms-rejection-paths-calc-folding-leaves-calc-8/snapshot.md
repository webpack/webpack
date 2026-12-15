## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer whitespace[12,13] delim[13,14] right-parenthesis[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="x" name[2,3] value[4,15]
      value: Function[4,15] name="calc" name[4,8]
        value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
        value[1]: Whitespace[12,13] value=" "
        value[2]: Delim[13,14] value="+"
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1px +);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(1px +)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1px +)}
```
