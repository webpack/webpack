## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] dimension[10,13|10,11|11,13]integer delim[13,14] dimension[14,17|14,15|15,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="padding" name[2,9] value[10,17]
      value[0]: Dimension[10,13] name="px" value=2 integer name[11,13] value[10,11]
      value[1]: Delim[13,14] value="/"
      value[2]: Dimension[14,17] name="px" value=2 integer name[15,17] value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 2px/2px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:2px/2px}
```

## prints {"mode":"copy"}: code

```
a{padding:2px/2px}
```
