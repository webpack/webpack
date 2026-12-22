## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"visit":{"types":["QualifiedRule","Declaration"],"exit":false,"at":[{"type":"QualifiedRule","do":"skipChildren"}]}}: visits

```
QualifiedRule[0,12] !skipChildren
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{color:red}
```

## prints {"mode":"minify","recurseBlocks":false}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:red}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"fields":["source"],"exit":false,"at":[{"type":"Declaration","do":"insert","args":["before","x:1"]}]}}: code

```
a{x:1;color:red}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"fields":["source"],"exit":false,"at":[{"type":"Declaration","do":"insert","args":["before","x:1"]}]}}: visits

```
Declaration[2,11] source="color:red" !insert
Declaration[12,15] source="x:1"
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","on":"exit","do":"remove"}]}}: visits

```
QualifiedRule[0,12]
/QualifiedRule !remove
```

## prints {"visit":{"types":["Declaration","QualifiedRule"],"fields":["source"],"exit":false,"at":[{"type":"QualifiedRule","do":"skipChildren"}]}}: visits

```
QualifiedRule[0,12] source="a{color:red}" !skipChildren
```
