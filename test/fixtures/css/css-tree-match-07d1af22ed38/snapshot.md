## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,7]integer whitespace[7,8] ident[8,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value[0]: Number[4,7] value=123 integer value[4,7]
      value[1]: Whitespace[7,8] value=" "
      value[2]: Ident[8,11] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  p: 123 foo;
}

```

## prints {"mode":"minify"}: code

```
a{p:123 foo}
```

## prints {"mode":"copy"}: code

```
a{p:123 foo}
```
