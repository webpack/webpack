## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,4] delim[4,5] ident[5,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="co�lor" name[2,8] value[9,12]
      value: Ident[9,12] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  co�lor: red;
}

```

## prints {"mode":"minify"}: code

```
a{co�lor:red}
```

## prints {"mode":"copy"}: code

```
"a{co\u0000lor:red}"
```
