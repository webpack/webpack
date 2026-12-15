## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] ident[19,32] right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="clip-path" name[2,11] value[12,33]
      value: Function[12,33] name="circle" name[12,18]
        value: Ident[19,32] value="farthest-side"
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: circle(farthest-side);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:circle(farthest-side)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:circle(farthest-side)}
```
