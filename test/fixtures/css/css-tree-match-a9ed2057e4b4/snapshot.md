## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] semicolon[8,9] right-parenthesis[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value: Function[4,10] name="foo" name[4,7]
        value: Semicolon[8,9] value=";"
```

## prints {"mode":"beautify"}: code

```
a {
  p: foo(;);
}

```

## prints {"mode":"minify"}: code

```
a{p:foo(;)}
```

## prints {"mode":"copy"}: code

```
a{p:foo(;)}
```
