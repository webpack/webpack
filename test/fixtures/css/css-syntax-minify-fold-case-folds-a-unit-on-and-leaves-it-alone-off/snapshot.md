## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] dimension[10,13|10,11|11,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[2,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,13] name="margin" name[3,9] value[10,13]
      value: Dimension[10,13] name="PX" value=1 integer name[11,13] value[10,11]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: 1px;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":false}}: code

```
.a{margin:1PX}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"foldCase":true}}: code

```
.a{margin:1px}
```

## prints {"mode":"copy"}: code

```
.a{margin:1PX}
```
