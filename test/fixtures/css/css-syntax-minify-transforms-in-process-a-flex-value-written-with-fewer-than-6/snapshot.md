## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] whitespace[11,12] number[12,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="flex" name[2,6] value[7,13]
      value[0]: Ident[7,11] value="auto"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Number[12,13] value=1 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: auto 1;
}

```

## prints {"mode":"minify"}: code

```
a{flex:auto}
```

## prints {"mode":"copy"}: code

```
a{flex:auto 1}
```
