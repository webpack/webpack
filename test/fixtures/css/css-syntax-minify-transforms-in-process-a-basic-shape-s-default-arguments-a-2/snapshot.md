## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,21|14,20] ident[21,33] whitespace[33,34] ident[34,36] whitespace[36,37] dimension[37,41|37,39|39,41]integer right-parenthesis[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="offset-path" name[2,13] value[14,42]
      value: Function[14,42] name="circle" name[14,20]
        value[0]: Ident[21,33] value="closest-side"
        value[1]: Whitespace[33,34] value=" "
        value[2]: Ident[34,36] value="at"
        value[3]: Whitespace[36,37] value=" "
        value[4]: Dimension[37,41] name="px" value=10 integer name[39,41] value[37,39]
```

## prints {"mode":"beautify"}: code

```
a {
  offset-path: circle(closest-side at 10px);
}

```

## prints {"mode":"minify"}: code

```
a{offset-path:circle(at 10px)}
```

## prints {"mode":"copy"}: code

```
a{offset-path:circle(closest-side at 10px)}
```
