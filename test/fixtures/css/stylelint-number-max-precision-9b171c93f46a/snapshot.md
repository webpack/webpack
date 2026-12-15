## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,14|9,12|12,14]number semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="top" name[4,7] value[9,14]
      value: Dimension[9,14] name="px" value=3.1 name[12,14] value[9,12]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 3.1px;
}

```

## prints {"mode":"minify"}: code

```
a{top:3.1px}
```

## prints {"mode":"copy"}: code

```
a { top: 3.1px; }
```
