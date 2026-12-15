## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] whitespace[7,9] ident[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="b" name[2,3] value[4,10]
      value[0]: Ident[4,7] value="c,"
      value[1]: Whitespace[7,9] value="  "
      value[2]: Ident[9,10] value="d"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c\, d;
}

```

## prints {"mode":"minify"}: code

```
a{b:c\, d}
```

## prints {"mode":"copy"}: code

```
a{b:c\,  d}
```
