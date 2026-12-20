## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] ident[14,19] whitespace[19,20] ident[20,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="outline" name[2,9] value[10,32]
      value[0]: Dimension[10,13] name="px" value=2 integer name[11,13] value[10,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,19] value="solid"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Ident[20,32] value="currentColor"
```

## prints {"mode":"beautify"}: code

```
a {
  outline: 2px solid currentColor;
}

```

## prints {"mode":"minify"}: code

```
a{outline:2px solid currentcolor}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{outline:2px solid}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11","chrome 140"]}}: code

```
a{outline:2px solid currentcolor}
```

## prints {"mode":"copy"}: code

```
a{outline:2px solid currentColor}
```
