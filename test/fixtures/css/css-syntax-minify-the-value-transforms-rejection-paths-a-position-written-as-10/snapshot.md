## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="background-position" name[2,21] value[22,26]
      value: Ident[22,26] value="left"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: left;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0%}
```

## prints {"mode":"copy"}: code

```
a{background-position:left}
```
