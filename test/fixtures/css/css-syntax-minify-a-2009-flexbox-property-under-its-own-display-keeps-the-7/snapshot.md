## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,21] colon[21,22] number[22,23]integer semicolon[23,24] ident[24,42] colon[42,43] ident[43,51] semicolon[51,52] ident[52,66] colon[66,67] ident[67,73] semicolon[73,74] ident[74,81] colon[81,82] ident[82,93] semicolon[93,94] ident[94,102] colon[102,103] ident[103,109] right-curly-bracket[109,110] end=110
```

## parses: tree

```
Stylesheet[0,110]
  rules: QualifiedRule[0,110] block[2,110]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,23] name="-webkit-line-clamp" name[3,21] value[22,23]
      value: Number[22,23] value=2 integer value[22,23]
    declarations[1]: Declaration[24,51] name="-webkit-box-orient" name[24,42] value[43,51]
      value: Ident[43,51] value="vertical"
    declarations[2]: Declaration[52,73] name="flex-direction" name[52,66] value[67,73]
      value: Ident[67,73] value="column"
    declarations[3]: Declaration[74,93] name="display" name[74,81] value[82,93]
      value: Ident[82,93] value="-webkit-box"
    declarations[4]: Declaration[94,109] name="overflow" name[94,102] value[103,109]
      value: Ident[103,109] value="hidden"
```

## prints {"mode":"beautify"}: code

```
.a {
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  flex-direction: column;
  display: -webkit-box;
  overflow: hidden;
}

```

## prints {"mode":"minify"}: code

```
.a{-webkit-line-clamp:2;-webkit-box-orient:vertical;flex-direction:column;display:-webkit-box;overflow:hidden}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{-webkit-line-clamp:2;-webkit-box-orient:vertical;flex-direction:column;display:-webkit-box;overflow:hidden}
```

## prints {"mode":"copy"}: code

```
.a{-webkit-line-clamp:2;-webkit-box-orient:vertical;flex-direction:column;display:-webkit-box;overflow:hidden}
```
