## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,19|9,12|12,19]number semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="top" name[4,7] value[9,19]
      value: Dimension[9,19] name="my-unit" value=1.2 name[12,19] value[9,12]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 1.2my-unit;
}

```

## prints {"mode":"minify"}: code

```
a{top:1.2my-unit}
```

## prints {"mode":"copy"}: code

```
a { top: 1.2my-unit; }
```
