## tokenizes: tokens

```
ident[0,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,20] colon[20,21] whitespace[21,22] ident[22,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[3,36]
    prelude[0]: Ident[0,2] value="ol"
    prelude[1]: Whitespace[2,3] value=" "
    declarations: Declaration[5,33] name="list-style-type" name[5,20] value[22,33]
      value: Ident[22,33] value="UPPER-ALPHA"
```

## prints {"mode":"beautify"}: code

```
ol {
  list-style-type: UPPER-ALPHA;
}

```

## prints {"mode":"minify"}: code

```
ol{list-style-type:UPPER-ALPHA}
```

## prints {"mode":"copy"}: code

```
ol { list-style-type: UPPER-ALPHA; }
```
