## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] ident[19,25] whitespace[25,26] ident[26,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="transform-origin" name[2,18] value[19,32]
      value[0]: Ident[19,25] value="center"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Ident[26,32] value="bottom"
```

## prints {"mode":"beautify"}: code

```
a {
  transform-origin: center bottom;
}

```

## prints {"mode":"minify"}: code

```
a{transform-origin:bottom}
```

## prints {"mode":"copy"}: code

```
a{transform-origin:center bottom}
```
