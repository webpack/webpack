## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer whitespace[14,15] dimension[15,18|15,16|16,18]integer semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="inset" name[4,9] value[11,18]
      value[0]: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Dimension[15,18] name="px" value=2 integer name[16,18] value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  inset: 1px 2px;
}

```

## prints {"mode":"minify"}: code

```
a{inset:1px 2px}
```

## prints {"mode":"copy"}: code

```
a { inset: 1px 2px; }
```
