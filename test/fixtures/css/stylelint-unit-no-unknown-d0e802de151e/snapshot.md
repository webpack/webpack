## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,20|12,14|14,20]integer semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="margin" name[4,10] value[12,20]
      value: Dimension[12,20] name="pixels" value=10 integer name[14,20] value[12,14]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 10pixels;
}

```

## prints {"mode":"minify"}: code

```
a{margin:10pixels}
```

## prints {"mode":"copy"}: code

```
a { margin: 10pixels; }
```
