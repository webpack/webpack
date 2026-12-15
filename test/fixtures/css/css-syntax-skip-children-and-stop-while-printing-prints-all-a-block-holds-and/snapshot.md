## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] left-square-bracket[4,5] ident[5,6] whitespace[6,7] ident[7,8] right-square-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="b" name[2,3] value[4,9]
      value: SimpleBlock[4,9] value="["
        value[0]: Ident[5,6] value="c"
        value[1]: Whitespace[6,7] value=" "
        value[2]: Ident[7,8] value="d"
```

## prints {"mode":"beautify"}: code

```
a {
  b: [c d];
}

```

## prints {"mode":"minify"}: code

```
a{b:[c d]}
```

## prints {"mode":"minify","visit":{"types":["SimpleBlock","Ident","Hash","Comment"],"exit":true,"at":[{"type":"SimpleBlock","do":"skipChildren"}]}}: visits

```
Ident[0,1]
/Ident
SimpleBlock[4,9] !skipChildren
/SimpleBlock
```

## prints {"visit":{"types":["SimpleBlock","Ident","Hash","Comment"],"exit":true,"at":[{"type":"SimpleBlock","do":"skipChildren"}]}}: visits

```
Ident[0,1]
/Ident
SimpleBlock[4,9] !skipChildren
/SimpleBlock
```

## prints {"mode":"minify","visit":{"types":["SimpleBlock","Ident","Hash","Comment"],"exit":true,"at":[{"type":"SimpleBlock","do":"skipChildren"}]}}: code

```
a{b:[c d]}
```

## prints {"mode":"copy"}: code

```
a{b:[c d]}
```
