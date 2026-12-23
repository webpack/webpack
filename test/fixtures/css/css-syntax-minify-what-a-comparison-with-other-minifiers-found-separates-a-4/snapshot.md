## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer whitespace[10,11] number[11,12]integer dimension[12,16|12,14|14,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="margin" name[2,8] value[9,16]
      value[0]: Number[9,10] value=0 integer value[9,10]
      value[1]: Whitespace[10,11] value=" "
      value[2]: Number[11,12] value=0 integer value[11,12]
      value[3]: Dimension[12,16] name="px" value=-2 integer name[14,16] value[12,14]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0 0 -2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0 0-2px}
```

## prints {"mode":"copy"}: code

```
a{margin:0 0-2px}
```
