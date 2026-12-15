## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,10]integer delim[10,11] number[11,12]integer delim[12,13] dimension[13,16|13,14|14,16]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="x" name[2,3] value[4,17]
      value: Function[4,17] name="calc" name[4,8]
        value[0]: Number[9,10] value=1 integer value[9,10]
        value[1]: Delim[10,11] value="/"
        value[2]: Number[11,12] value=3 integer value[11,12]
        value[3]: Delim[12,13] value="*"
        value[4]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1 / 3 * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:.333333334px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1/3*1px)}
```
