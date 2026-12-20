## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] ident[21,25] whitespace[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="perspective-origin" name[2,20] value[21,29]
      value[0]: Ident[21,25] value="left"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Ident[26,29] value="top"
```

## prints {"mode":"beautify"}: code

```
a {
  perspective-origin: left top;
}

```

## prints {"mode":"minify"}: code

```
a{perspective-origin:0%0%}
```

## prints {"mode":"copy"}: code

```
a{perspective-origin:left top}
```
