## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-square-bracket[4,5] right-parenthesis[5,6] right-square-bracket[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="p" name[2,3] value[4,7]
      value: SimpleBlock[4,7] value="["
        value: RightParenthesis[5,6] value=")"
```

## prints {"mode":"beautify"}: code

```
a {
  p: [)];
}

```

## prints {"mode":"minify"}: code

```
a{p:[)]}
```

## prints {"mode":"copy"}: code

```
a{p:[)]}
```
