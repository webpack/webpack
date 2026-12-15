## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] dimension[8,13|8,9|9,13]integer comma[13,14] whitespace[14,15] dimension[15,20|15,16|16,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value: Function[4,21] name="max" name[4,7]
        value[0]: Dimension[8,13] name="grad" value=1 integer name[9,13] value[8,9]
        value[1]: Comma[13,14] value=","
        value[2]: Whitespace[14,15] value=" "
        value[3]: Dimension[15,20] name="turn" value=2 integer name[16,20] value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  p: max(1grad, 2turn);
}

```

## prints {"mode":"minify"}: code

```
a{p:max(1grad,2turn)}
```

## prints {"mode":"copy"}: code

```
a{p:max(1grad, 2turn)}
```
