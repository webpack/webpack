## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] function[18,23|18,22] ident[23,26] right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="flex-line-count" name[2,17] value[18,27]
      value: Function[18,27] name="calc" name[18,22]
        value: Ident[23,26] value="NaN"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-line-count: calc(nan);
}

```

## prints {"mode":"minify"}: code

```
a{flex-line-count:calc(NaN)}
```

## prints {"mode":"copy"}: code

```
a{flex-line-count:calc(NaN)}
```
