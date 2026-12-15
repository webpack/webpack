## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,8] whitespace[8,9] ident[9,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="p" name[2,3] value[4,15]
      value[0]: Ident[4,8] value="prog"
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,11] value="id"
      value[3]: Colon[11,12] value=":"
      value[4]: Ident[12,15] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  p: prog id:foo;
}

```

## prints {"mode":"minify"}: code

```
a{p:prog id:foo}
```

## prints {"mode":"copy"}: code

```
a{p:prog id:foo}
```
