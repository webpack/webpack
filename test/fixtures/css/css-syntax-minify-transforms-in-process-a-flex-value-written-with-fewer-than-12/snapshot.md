## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer whitespace[8,9] percentage[9,12|9,11]integer right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="flex" name[2,6] value[7,12]
      value[0]: Number[7,8] value=2 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Percentage[9,12] value=50 integer value[9,11]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 2 50%;
}

```

## prints {"mode":"minify"}: code

```
a{flex:2 50%}
```

## prints {"mode":"copy"}: code

```
a{flex:2 50%}
```
