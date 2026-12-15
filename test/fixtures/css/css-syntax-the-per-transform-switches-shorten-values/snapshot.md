## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] dimension[13,16|13,14|14,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="margin" name[2,8] value[9,16]
      value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px}
```

## prints {"mode":"minify","transforms":{"shortenValues":false}}: code

```
a{margin:1px 1px}
```

## prints {"mode":"copy"}: code

```
a{margin:1px 1px}
```
