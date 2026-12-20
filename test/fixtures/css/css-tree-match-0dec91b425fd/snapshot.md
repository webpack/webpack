## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,10] colon[10,11] whitespace[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="p" name[2,3] value[4,15]
      value[0]: Ident[4,10] value="progid"
      value[1]: Colon[10,11] value=":"
      value[2]: Whitespace[11,12] value=" "
      value[3]: Ident[12,15] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  p: progid: foo;
}

```

## prints {"mode":"minify"}: code

```
a{p:progid:foo}
```

## prints {"mode":"copy"}: code

```
a{p:progid: foo}
```
