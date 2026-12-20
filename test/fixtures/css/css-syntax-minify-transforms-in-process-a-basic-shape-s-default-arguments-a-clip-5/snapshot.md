## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,20|12,19] ident[20,32] whitespace[32,33] ident[33,45] right-parenthesis[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,46] name="clip-path" name[2,11] value[12,46]
      value: Function[12,46] name="ellipse" name[12,19]
        value[0]: Ident[20,32] value="closest-side"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Ident[33,45] value="closest-side"
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: ellipse(closest-side closest-side);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:ellipse()}
```

## prints {"mode":"copy"}: code

```
a{clip-path:ellipse(closest-side closest-side)}
```
