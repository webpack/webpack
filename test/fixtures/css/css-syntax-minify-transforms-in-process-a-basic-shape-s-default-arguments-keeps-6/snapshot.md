## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,19|14,18] ident[19,26] comma[26,27] string[27,37|28,36] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="offset-path" name[2,13] value[14,38]
      value: Function[14,38] name="path" name[14,18]
        value[0]: Ident[19,26] value="nonzero"
        value[1]: Comma[26,27] value=","
        value[2]: String[27,37] value="M0 0H100" value[28,36]
```

## prints {"mode":"beautify"}: code

```
a {
  offset-path: path(nonzero, "M0 0H100");
}

```

## prints {"mode":"minify"}: code

```
a{offset-path:path(nonzero,"M0 0H100")}
```

## prints {"mode":"copy"}: code

```
a{offset-path:path(nonzero,"M0 0H100")}
```
