## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-parenthesis[4,5] left-square-bracket[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] right-square-bracket[8,9] right-parenthesis[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value: SimpleBlock[4,10] value="("
        value: SimpleBlock[5,9] value="["
          value: SimpleBlock[6,8] value="{"
```

## prints {"mode":"beautify"}: code

```
a {
  p: ([{}]);
}

```

## prints {"mode":"minify"}: code

```
a{p:([{}])}
```

## prints {"mode":"copy"}: code

```
a{p:([{}])}
```
