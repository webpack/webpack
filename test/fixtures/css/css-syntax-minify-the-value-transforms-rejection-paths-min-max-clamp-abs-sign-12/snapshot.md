## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] dimension[8,11|8,9|9,11]integer comma[11,12] dimension[12,15|12,13|13,15]integer right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="x" name[2,3] value[4,16]
      value: Function[4,16] name="min" name[4,7]
        value[0]: Dimension[8,11] name="em" value=1 integer name[9,11] value[8,9]
        value[1]: Comma[11,12] value=","
        value[2]: Dimension[12,15] name="px" value=2 integer name[13,15] value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  x: min(1em, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{x:min(1em,2px)}
```

## prints {"mode":"copy"}: code

```
a{x:min(1em,2px)}
```
