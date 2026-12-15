## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,15|9,14] ident[15,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="filter" name[2,8] value[9,23]
      value: Function[9,23] name="alpha" name[9,14]
        value[0]: Ident[15,22] value="opacity"
        value[1]: RightCurlyBracket[22,23] value="}"
```

## prints {"mode":"beautify"}: code

```
a {
  filter: alpha(opacity});
}

```

## prints {"mode":"minify"}: code

```
a{filter:alpha(opacity})}
```

## prints {"mode":"copy"}: code

```
a{filter:alpha(opacity}
```
