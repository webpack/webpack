## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] whitespace[8,9] left-parenthesis[9,10] left-square-bracket[10,11] right-parenthesis[11,12] right-square-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="--var" name[2,7] value[9,14]
      value: SimpleBlock[9,14] value="("
        value[0]: SimpleBlock[10,13] value="["
          value: RightParenthesis[11,12] value=")"
        value[1]: RightCurlyBracket[13,14] value="}"
```

## prints {"mode":"beautify"}: code

```
a {
  --var: ([)]});
}

```

## prints {"mode":"minify"}: code

```
a{--var:([)]}
```

## prints {"mode":"copy"}: code

```
a{--var: ([)]}
```
