## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] whitespace[7,8] ident[8,11] comma[11,12] whitespace[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="p" name[2,3] value[4,16]
      value[0]: Ident[4,7] value="red"
      value[1]: Whitespace[7,8] value=" "
      value[2]: Ident[8,11] value="foo"
      value[3]: Comma[11,12] value=","
      value[4]: Whitespace[12,13] value=" "
      value[5]: Ident[13,16] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  p:
    red foo,
    foo;
}

```

## prints {"mode":"minify"}: code

```
a{p:red foo,foo}
```

## prints {"mode":"copy"}: code

```
a{p:red foo, foo}
```
