## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,20] semicolon[20,21] ident[21,32] colon[32,33] ident[33,39] whitespace[39,40] ident[40,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="place-items" name[2,13] value[14,20]
      value: Ident[14,20] value="center"
    declarations[1]: Declaration[21,45] name="place-items" name[21,32] value[33,45]
      value[0]: Ident[33,39] value="center"
      value[1]: Whitespace[39,40] value=" "
      value[2]: Ident[40,45] value="start"
```

## prints {"mode":"beautify"}: code

```
a {
  place-items: center;
  place-items: center start;
}

```

## prints {"mode":"minify"}: code

```
a{place-items:center;place-items:center start}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
a{place-items:center;place-items:center start}
```

## prints {"mode":"copy"}: code

```
a{place-items:center;place-items:center start}
```
