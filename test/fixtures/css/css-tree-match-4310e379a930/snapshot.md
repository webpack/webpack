## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,10] whitespace[10,11] ident[11,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value[0]: Ident[4,10] value="length"
      value[1]: Whitespace[10,11] value=" "
      value[2]: Ident[11,17] value="length"
```

## prints {"mode":"beautify"}: code

```
a {
  p: length length;
}

```

## prints {"mode":"minify"}: code

```
a{p:length length}
```

## prints {"mode":"copy"}: code

```
a{p:length length}
```
