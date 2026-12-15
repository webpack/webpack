## tokenizes: tokens

```
ident[0,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,20] colon[20,21] whitespace[21,22] ident[22,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[3,45]
    prelude[0]: Ident[0,2] value="ol"
    prelude[1]: Whitespace[2,3] value=" "
    declarations: Declaration[5,42] name="list-style-type" name[5,20] value[22,42]
      value: Ident[22,42] value="custom-counter-style"
```

## prints {"mode":"beautify"}: code

```
ol {
  list-style-type: custom-counter-style;
}

```

## prints {"mode":"minify"}: code

```
ol{list-style-type:custom-counter-style}
```

## prints {"mode":"copy"}: code

```
ol { list-style-type: custom-counter-style; }
```
