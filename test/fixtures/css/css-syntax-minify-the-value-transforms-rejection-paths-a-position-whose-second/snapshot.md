## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] number[22,23]integer whitespace[23,24] ident[24,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="background-position" name[2,21] value[22,30]
      value[0]: Number[22,23] value=0 integer value[22,23]
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,30] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: 0 center;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0}
```

## prints {"mode":"copy"}: code

```
a{background-position:0 center}
```
