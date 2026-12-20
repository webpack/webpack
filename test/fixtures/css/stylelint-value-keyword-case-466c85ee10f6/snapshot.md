## tokenizes: tokens

```
ident[0,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,20] colon[20,21] whitespace[21,22] ident[22,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[3,31]
    prelude[0]: Ident[0,2] value="ol"
    prelude[1]: Whitespace[2,3] value=" "
    declarations: Declaration[5,28] name="list-style-type" name[5,20] value[22,28]
      value: Ident[22,28] value="SOMALI"
```

## prints {"mode":"beautify"}: code

```
ol {
  list-style-type: SOMALI;
}

```

## prints {"mode":"minify"}: code

```
ol{list-style-type:SOMALI}
```

## prints {"mode":"copy"}: code

```
ol { list-style-type: SOMALI; }
```
