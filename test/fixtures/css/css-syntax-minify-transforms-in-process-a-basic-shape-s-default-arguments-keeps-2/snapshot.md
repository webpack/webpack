## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] ident[19,31] whitespace[31,32] ident[32,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="clip-path" name[2,11] value[12,45]
      value: Function[12,45] name="circle" name[12,18]
        value[0]: Ident[19,31] value="closest-side"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,44] value="closest-side"
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: circle(closest-side closest-side);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:circle(closest-side closest-side)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:circle(closest-side closest-side)}
```
