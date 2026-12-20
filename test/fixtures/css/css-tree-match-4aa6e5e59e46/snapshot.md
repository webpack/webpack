## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,10] whitespace[10,11] colon[11,12] whitespace[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="p" name[2,3] value[4,16]
      value[0]: Ident[4,10] value="progid"
      value[1]: Whitespace[10,11] value=" "
      value[2]: Colon[11,12] value=":"
      value[3]: Whitespace[12,13] value=" "
      value[4]: Ident[13,16] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  p: progid : foo;
}

```

## prints {"mode":"minify"}: code

```
a{p:progid:foo}
```

## prints {"mode":"copy"}: code

```
a{p:progid : foo}
```
