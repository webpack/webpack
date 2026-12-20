## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,17|9,15|15,17]integer delim[17,18] number[18,21]number right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="x" name[2,3] value[4,22]
      value: Function[4,22] name="calc" name[4,8]
        value[0]: Dimension[9,17] name="px" value=123456 integer name[15,17] value[9,15]
        value[1]: Delim[17,18] value="/"
        value[2]: Number[18,21] value=1.1 value[18,21]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(123456px / 1.1);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(123456px/1.1)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(123456px/1.1)}
```
