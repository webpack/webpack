## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] comma[16,17] dimension[17,20|17,18|18,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="x" name[2,3] value[4,21]
      value: Function[4,21] name="min" name[4,7]
        value[0]: Function[8,16] name="var" name[8,11]
          value: Ident[12,15] value="--x"
        value[1]: Comma[16,17] value=","
        value[2]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  x: min(var(--x), 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:min(var(--x),1px)}
```

## prints {"mode":"copy"}: code

```
a{x:min(var(--x),1px)}
```
