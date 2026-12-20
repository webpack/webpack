## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,15] whitespace[15,16] dimension[16,19|16,17|17,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="border" name[2,8] value[9,19]
      value[0]: Ident[9,15] value="medium"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  border: medium 1px;
}

```

## prints {"mode":"minify"}: code

```
a{border:medium 1px}
```

## prints {"mode":"copy"}: code

```
a{border:medium 1px}
```
