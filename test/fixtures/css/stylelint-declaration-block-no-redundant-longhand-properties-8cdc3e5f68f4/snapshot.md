## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer whitespace[14,15] dimension[15,18|15,16|16,18]integer whitespace[18,19] dimension[19,22|19,20|20,22]integer semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="inset" name[4,9] value[11,22]
      value[0]: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Dimension[15,18] name="px" value=2 integer name[16,18] value[15,16]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Dimension[19,22] name="px" value=3 integer name[20,22] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  inset: 1px 2px 3px;
}

```

## prints {"mode":"minify"}: code

```
a{inset:1px 2px 3px}
```

## prints {"mode":"copy"}: code

```
a { inset: 1px 2px 3px; }
```
