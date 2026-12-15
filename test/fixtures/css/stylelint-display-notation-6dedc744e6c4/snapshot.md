## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,17] whitespace[17,18] ident[18,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="display" name[4,11] value[13,27]
      value[0]: Ident[13,17] value="flow"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,27] value="list-item"
```

## prints {"mode":"beautify"}: code

```
a {
  display: flow list-item;
}

```

## prints {"mode":"minify"}: code

```
a{display:flow list-item}
```

## prints {"mode":"copy"}: code

```
a { display: flow list-item; }
```
