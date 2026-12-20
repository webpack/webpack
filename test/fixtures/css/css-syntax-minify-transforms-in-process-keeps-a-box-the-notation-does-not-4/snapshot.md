## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] dimension[11,14|11,12|12,14]integer whitespace[14,15] dimension[15,18|15,16|16,18]integer right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="--margin" name[2,10] value[11,18]
      value[0]: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  --margin: 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{--margin:1px 1px}
```

## prints {"mode":"copy"}: code

```
a{--margin:1px 1px}
```
