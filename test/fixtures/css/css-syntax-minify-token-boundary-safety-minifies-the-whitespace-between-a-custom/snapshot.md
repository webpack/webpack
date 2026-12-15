## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer whitespace[9,13] dimension[13,16|13,14|14,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="--x" name[2,5] value[6,16]
      value[0]: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
      value[1]: Whitespace[9,13] value="    "
      value[2]: Dimension[13,16] name="px" value=2 integer name[14,16] value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 1px    2px;
}

```

## prints {"mode":"minify"}: code

```
a{--x:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{--x:1px    2px}
```
