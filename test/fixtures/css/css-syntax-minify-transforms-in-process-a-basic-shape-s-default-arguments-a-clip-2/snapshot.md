## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] ident[19,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="clip-path" name[2,11] value[12,32]
      value: Function[12,32] name="circle" name[12,18]
        value: Ident[19,31] value="closest-side"
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: circle(closest-side);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:circle()}
```

## prints {"mode":"copy"}: code

```
a{clip-path:circle(closest-side)}
```
