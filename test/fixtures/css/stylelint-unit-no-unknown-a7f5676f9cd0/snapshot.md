## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,23|12,14|14,23]integer semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="margin" name[4,10] value[12,23]
      value: Dimension[12,23] name="--my-unit" value=10 integer name[14,23] value[12,14]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 10--my-unit;
}

```

## prints {"mode":"minify"}: code

```
a{margin:10--my-unit}
```

## prints {"mode":"copy"}: code

```
a { margin: 10--my-unit; }
```
