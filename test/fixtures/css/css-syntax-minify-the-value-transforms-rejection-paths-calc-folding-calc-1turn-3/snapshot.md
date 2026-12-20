## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,14|9,10|10,14]integer delim[14,15] number[15,16]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="x" name[2,3] value[4,17]
      value: Function[4,17] name="calc" name[4,8]
        value[0]: Dimension[9,14] name="turn" value=1 integer name[10,14] value[9,10]
        value[1]: Delim[14,15] value="/"
        value[2]: Number[15,16] value=3 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1turn / 3);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(1turn/3)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1turn/3)}
```
