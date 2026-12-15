## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,15] semicolon[15,16] ident[16,26] colon[26,27] ident[27,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="overflow" name[2,10] value[11,15]
      value: Ident[11,15] value="auto"
    declarations[1]: Declaration[16,33] name="overflow-x" name[16,26] value[27,33]
      value: Ident[27,33] value="hidden"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: auto;
  overflow-x: hidden;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:auto;overflow-x:hidden}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{overflow:hidden auto}
```

## prints {"mode":"minify","environment":{"browsers":["safari 13"]}}: code

```
a{overflow:auto;overflow-x:hidden}
```

## prints {"mode":"copy"}: code

```
a{overflow:auto;overflow-x:hidden}
```
