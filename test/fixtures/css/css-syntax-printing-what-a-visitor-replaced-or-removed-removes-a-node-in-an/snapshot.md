## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,17] name="top" name[12,15] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;top:0}
```

## prints {"mode":"copy"}: code

```
a{color:red;top:0}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"color","do":"remove"}]}}: code

```
a{top:0}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"color","do":"remove"}]}}: visits

```
Declaration[2,11] !remove
Declaration[12,17]
```

## prints {"mode":"beautify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":["before",{"node":"declarations:1"},{"node":"declarations"}]}]}}: code

```
a {
  top: 0;
  color: red;
}

```

## prints {"mode":"beautify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":["before",{"node":"declarations:1"},{"node":"declarations"}]}]}}: visits

```
QualifiedRule[0,18] !insert
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","on":"exit","name":"top","do":"remove"}]}}: code

```
a{color:red}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","on":"exit","name":"top","do":"remove"}]}}: visits

```
Declaration[2,11]
Declaration[12,17]
/Declaration !remove
```
