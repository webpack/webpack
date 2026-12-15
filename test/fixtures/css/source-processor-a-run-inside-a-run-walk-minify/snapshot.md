## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] whitespace[7,8] colon[8,9] whitespace[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[2,15]
    prelude[0]: Ident[0,1] value="i"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="top" name[4,7] value[10,13]
      value: Dimension[10,13] name="px" value=0 integer name[11,13] value[10,11]
```

## prints {"mode":"beautify"}: code

```
i {
  top: 0px;
}

```

## prints {"mode":"minify"}: code

```
i{top:0}
```

## prints {"mode":"copy"}: code

```
i { top : 0px }
```
