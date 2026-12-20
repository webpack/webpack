## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] comment[26,31|28,29|26,28]/* ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="background-position" name[2,21] value[22,34]
      value[0]: Ident[22,26] value="left"
      value[1]: Ident[31,34] value="top"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: left/*c*/top;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0%0%}
```

## prints {"mode":"copy"}: code

```
a{background-position:left/*c*/top}
```
