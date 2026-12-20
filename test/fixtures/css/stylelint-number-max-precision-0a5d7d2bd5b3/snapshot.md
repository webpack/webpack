## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,21|9,14|14,21]number semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="top" name[4,7] value[9,21]
      value: Dimension[9,21] name="my-unit" value=3.245 name[14,21] value[9,14]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 3.245my-unit;
}

```

## prints {"mode":"minify"}: code

```
a{top:3.245my-unit}
```

## prints {"mode":"copy"}: code

```
a { top: 3.245my-unit; }
```
