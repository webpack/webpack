## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,22] semicolon[22,23] whitespace[23,24] ident[24,29] colon[29,30] whitespace[30,31] ident[31,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,22] name="width" name[4,9] value[11,22]
      value: Ident[11,22] value="min-content"
    declarations[1]: Declaration[24,42] name="width" name[24,29] value[31,42]
      value: Ident[31,42] value="max-content"
```

## prints {"mode":"beautify"}: code

```
p {
  width: min-content;
  width: max-content;
}

```

## prints {"mode":"minify"}: code

```
p{width:min-content;width:max-content}
```

## prints {"mode":"copy"}: code

```
p { width: min-content; width: max-content; }
```
