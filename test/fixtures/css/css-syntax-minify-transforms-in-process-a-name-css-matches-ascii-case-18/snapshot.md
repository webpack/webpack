## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] ident[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[9,14]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="BEFORE"
    declarations: Declaration[10,13] name="b" name[10,11] value[12,13]
      value: Ident[12,13] value="c"
```

## prints {"mode":"beautify"}: code

```
a::before {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:before{b:c}
```

## prints {"mode":"copy"}: code

```
a::BEFORE{b:c}
```
