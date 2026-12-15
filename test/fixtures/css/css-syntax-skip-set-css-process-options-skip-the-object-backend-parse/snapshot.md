## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer whitespace[5,6] dimension[6,9|6,7|7,9]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="p" name[2,3] value[4,9]
      value[0]: Number[4,5] value=1 integer value[4,5]
      value[1]: Whitespace[5,6] value=" "
      value[2]: Dimension[6,9] name="px" value=2 integer name[7,9] value[6,7]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1 2px;
}

```

## prints {"mode":"minify"}: code

```
a{p:1 2px}
```

## prints {"skip":{"types":["Number"]},"visit":{"types":["Declaration"],"exit":false}}: visits

```
Declaration[2,9]
```

## prints {"mode":"copy"}: code

```
a{p:1 2px}
```
