## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] whitespace[8,9] left-parenthesis[9,10] right-parenthesis[10,11] right-square-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="--var" name[2,7] value[9,12]
      value[0]: SimpleBlock[9,11] value="("
      value[1]: RightSquareBracket[11,12] value="]"
```

## prints {"mode":"beautify"}: code

```
a {
  --var: ()];
}

```

## prints {"mode":"minify"}: code

```
a{--var:()]}
```

## prints {"mode":"copy"}: code

```
a{--var: ()]}
```
