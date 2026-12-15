## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,17] whitespace[17,18] ident[18,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="overflow" name[2,10] value[11,24]
      value[0]: Ident[11,17] value="hidden"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,24] value="hidden"
```

## prints {"mode":"beautify"}: code

```
a {
  overflow: hidden hidden;
}

```

## prints {"mode":"minify"}: code

```
a{overflow:hidden}
```

## prints {"mode":"copy"}: code

```
a{overflow:hidden hidden}
```
