## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,20] name="margin" name[12,18] value[19,20]
      value: Number[19,20] value=0 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;margin:0}
```

## prints {"mode":"copy"}: code

```
a{color:red;margin:0}
```

## prints {"mode":"minify","visit":{"types":["Declaration","QualifiedRule"],"fields":["source"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":[{"Field":"declarations"},"z-index:1"]},{"type":"QualifiedRule","do":"insert","args":[{"Field":"prelude"},",b"]},{"type":"Declaration","name":"color","do":"insert","args":["after","top:1px"]},{"type":"Declaration","name":"margin","do":"replace","with":"padding:0"}]}}: code

```
a,b{color:red;z-index:1;padding:0;top:1px}
```

## prints {"mode":"minify","visit":{"types":["Declaration","QualifiedRule"],"fields":["source"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":[{"Field":"declarations"},"z-index:1"]},{"type":"QualifiedRule","do":"insert","args":[{"Field":"prelude"},",b"]},{"type":"Declaration","name":"color","do":"insert","args":["after","top:1px"]},{"type":"Declaration","name":"margin","do":"replace","with":"padding:0"}]}}: visits

```
QualifiedRule[0,21] source="a{color:red;margin:0}" !insert !insert
Declaration[2,11] source="color:red" !insert
Declaration[32,39] source="top:1px"
Declaration[12,20] source="margin:0" !replace
Declaration[39,48] source="padding:0"
Declaration[21,30] source="z-index:1"
```
