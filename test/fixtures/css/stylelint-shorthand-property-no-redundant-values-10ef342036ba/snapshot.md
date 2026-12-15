## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] dimension[20,23|20,21|21,23]integer semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="margin" name[4,10] value[12,23]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Dimension[16,19] name="px" value=2 integer name[17,19] value[16,17]
      value[3]: Whitespace[19,20] value=" "
      value[4]: Dimension[20,23] name="px" value=3 integer name[21,23] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px 2px 3px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px 2px 3px}
```

## prints {"mode":"copy"}: code

```
a { margin: 1px 2px 3px; }
```
