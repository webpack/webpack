## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,29|12,14|14,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="margin" name[4,10] value[12,29]
      value: Dimension[12,29] name="--my-other-unit" value=10 integer name[14,29] value[12,14]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 10--my-other-unit;
}

```

## prints {"mode":"minify"}: code

```
a{margin:10--my-other-unit}
```

## prints {"mode":"copy"}: code

```
a { margin: 10--my-other-unit; }
```
