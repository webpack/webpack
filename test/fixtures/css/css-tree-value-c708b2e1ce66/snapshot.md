## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-square-bracket[4,5] whitespace[5,6] ident[6,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value: SimpleBlock[4,10] value="["
        value[0]: Whitespace[5,6] value=" "
        value[1]: Ident[6,9] value="abc"
        value[2]: RightCurlyBracket[9,10] value="}"
```

## prints {"mode":"beautify"}: code

```
a {
  p: [abc}];
}

```

## prints {"mode":"minify"}: code

```
a{p:[abc}]}
```

## prints {"mode":"copy"}: code

```
a{p:[ abc}
```
