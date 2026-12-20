## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] semicolon[2,3] ident[3,7] colon[7,8] ident[8,13] semicolon[13,14] semicolon[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[3,13] name="prop" name[3,7] value[8,13]
      value: Ident[8,13] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  prop: value;
}

```

## prints {"mode":"minify"}: code

```
a{prop:value}
```

## prints {"mode":"copy"}: code

```
a{;prop:value;;}
```
