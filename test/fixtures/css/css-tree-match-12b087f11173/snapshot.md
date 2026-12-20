## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,7] comma[7,8] whitespace[8,9] ident[9,12] comma[12,13] whitespace[13,14] ident[14,17] comma[17,18] whitespace[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="p" name[2,3] value[4,22]
      value[0]: Ident[4,7] value="foo"
      value[1]: Comma[7,8] value=","
      value[2]: Whitespace[8,9] value=" "
      value[3]: Ident[9,12] value="foo"
      value[4]: Comma[12,13] value=","
      value[5]: Whitespace[13,14] value=" "
      value[6]: Ident[14,17] value="foo"
      value[7]: Comma[17,18] value=","
      value[8]: Whitespace[18,19] value=" "
      value[9]: Ident[19,22] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  p: foo, foo, foo, foo;
}

```

## prints {"mode":"minify"}: code

```
a{p:foo,foo,foo,foo}
```

## prints {"mode":"copy"}: code

```
a{p:foo, foo, foo, foo}
```
