## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] semicolon[5,6] ident[6,7] colon[7,8] ident[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[1,10]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
    declarations[1]: Declaration[6,9] name="d" name[6,7] value[8,9]
      value: Ident[8,9] value="e"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
  d: e;
}

```

## prints {"mode":"minify"}: code

```
a{b:c;d:e}
```

## prints {"mode":"copy"}: code

```
a{b:c;d:e}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"d","do":"setName","args":["x",{"node":"parent declarations"}]}]}}: code

```
a{b:c;d:e}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"d","do":"setName","args":["x",{"node":"parent declarations"}]}]}}: visits

```
Declaration[2,5]
Declaration[6,9] !setName: css syntax: a Declaration the walk printed already can no longer be edited; edit it before its exit visitors return
```
