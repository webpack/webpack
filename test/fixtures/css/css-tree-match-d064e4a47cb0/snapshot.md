## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,10] whitespace[10,11] ident[11,17] whitespace[17,18] ident[18,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="p" name[2,3] value[4,22]
      value[0]: Ident[4,10] value="center"
      value[1]: Whitespace[10,11] value=" "
      value[2]: Ident[11,17] value="length"
      value[3]: Whitespace[17,18] value=" "
      value[4]: Ident[18,22] value="left"
```

## prints {"mode":"beautify"}: code

```
a {
  p: center length left;
}

```

## prints {"mode":"minify"}: code

```
a{p:center length left}
```

## prints {"mode":"copy"}: code

```
a{p:center length left}
```
