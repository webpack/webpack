## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,18] whitespace[18,19] ident[19,23] whitespace[23,24] ident[24,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="display" name[4,11] value[13,33]
      value[0]: Ident[13,18] value="block"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,23] value="flow"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,33] value="list-item"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block flow list-item;
}

```

## prints {"mode":"minify"}: code

```
a{display:block flow list-item}
```

## prints {"mode":"copy"}: code

```
a { display: block flow list-item; }
```
