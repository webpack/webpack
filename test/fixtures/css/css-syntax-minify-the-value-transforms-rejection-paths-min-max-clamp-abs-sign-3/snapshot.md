## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] dimension[8,11|8,9|9,11]integer comma[11,12] dimension[12,17|12,15|15,17]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Function[4,18] name="min" name[4,7]
        value[0]: Dimension[8,11] name="in" value=1 integer name[9,11] value[8,9]
        value[1]: Comma[11,12] value=","
        value[2]: Dimension[12,17] name="px" value=100 integer name[15,17] value[12,15]
```

## prints {"mode":"beautify"}: code

```
a {
  x: min(1in, 100px);
}

```

## prints {"mode":"minify"}: code

```
a{x:1in}
```

## prints {"mode":"minify","convertLengthUnits":true}: code

```
a{x:6pc}
```

## prints {"mode":"copy"}: code

```
a{x:min(1in,100px)}
```
