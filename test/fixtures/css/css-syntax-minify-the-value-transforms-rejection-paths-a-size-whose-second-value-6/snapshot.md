## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,25] whitespace[25,26] ident[26,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="background-size" name[2,17] value[18,30]
      value[0]: Ident[18,25] value="contain"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Ident[26,30] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  background-size: contain auto;
}

```

## prints {"mode":"minify"}: code

```
a{background-size:contain auto}
```

## prints {"mode":"copy"}: code

```
a{background-size:contain auto}
```
