## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] ident[12,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="cursor" name[4,10] value[12,24]
      value: Ident[12,24] value="-webkit-grab"
```

## prints {"mode":"beautify"}: code

```
a {
  cursor: -webkit-grab;
}

```

## prints {"mode":"minify"}: code

```
a{cursor:-webkit-grab}
```

## prints {"mode":"copy"}: code

```
a { cursor: -webkit-grab; }
```
