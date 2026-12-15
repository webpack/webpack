## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,18] whitespace[18,19] ident[19,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="display" name[4,11] value[13,28]
      value[0]: Ident[13,18] value="block"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,28] value="list-item"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block list-item;
}

```

## prints {"mode":"minify"}: code

```
a{display:block list-item}
```

## prints {"mode":"copy"}: code

```
a { display: block list-item; }
```
