## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,20|12,19] ident[20,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="clip-path" name[2,11] value[12,38]
      value: Function[12,38] name="ellipse" name[12,19]
        value[0]: Ident[20,32] value="closest-side"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Dimension[33,37] name="px" value=10 integer name[35,37] value[33,35]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: ellipse(closest-side 10px);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:ellipse(closest-side 10px)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:ellipse(closest-side 10px)}
```
