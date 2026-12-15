## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="text-decoration" name[2,17] value[18,31]
      value[0]: Ident[18,27] value="underline"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Dimension[28,31] name="px" value=2 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline 2px;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline 2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
a{text-decoration:underline;text-decoration-thickness:2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 86"]}}: code

```
a{text-decoration:underline;text-decoration-thickness:2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 87"]}}: code

```
a{text-decoration:underline 2px}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline 2px}
```
