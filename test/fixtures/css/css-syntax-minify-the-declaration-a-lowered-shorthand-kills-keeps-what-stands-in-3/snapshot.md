## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,17] semicolon[17,18] ident[18,26] colon[26,27] ident[27,33] whitespace[33,34] ident[34,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="overflow" name[2,10] value[11,17]
      value: Ident[11,17] value="hidden"
    declarations[1]: Declaration[18,38] name="overflow" name[18,26] value[27,38]
      value[0]: Ident[27,33] value="hidden"
      value[1]: Whitespace[33,34] value=" "
      value[2]: Ident[34,38] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: hidden;
  overflow: hidden auto;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:hidden;overflow:hidden auto}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
a{overflow:hidden;overflow:hidden auto}
```

## prints {"mode":"copy"}: code

```
a{overflow:hidden;overflow:hidden auto}
```
