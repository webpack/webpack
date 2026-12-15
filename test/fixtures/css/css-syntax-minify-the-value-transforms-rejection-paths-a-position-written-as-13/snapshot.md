## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,25] whitespace[25,26] ident[26,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="background-position" name[2,21] value[22,30]
      value[0]: Ident[22,25] value="top"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Ident[26,30] value="left"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: top left;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0%0%}
```

## prints {"mode":"copy"}: code

```
a{background-position:top left}
```
