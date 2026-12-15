## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] whitespace[7,8] dimension[8,11|8,9|9,11]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value[0]: Ident[4,7] value="foo"
      value[1]: Whitespace[7,8] value=" "
      value[2]: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: foo 1px;
}

```

## prints {"mode":"minify"}: code

```
a{p:foo 1px}
```

## prints {"mode":"copy"}: code

```
a{p:foo 1px}
```
