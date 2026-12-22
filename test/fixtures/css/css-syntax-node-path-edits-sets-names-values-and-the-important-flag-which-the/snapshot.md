## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,21] name="width" name[12,17] value[18,21]
      value: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  width: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;width:1px}
```

## prints {"mode":"copy"}: code

```
a{color:red;width:1px}
```

## prints {"mode":"minify","visit":{"types":["Dimension"],"exit":false,"at":[{"type":"Dimension","do":"setName","args":["e1"]}]}}: code

```
a{color:red;width:1px}
```

## prints {"mode":"minify","visit":{"types":["Dimension"],"exit":false,"at":[{"type":"Dimension","do":"setName","args":["e1"]}]}}: visits

```
Dimension[18,21] !setName: css syntax: "e1" is no unit
```

## prints {"mode":"minify","visit":{"types":["Declaration","Ident","Dimension"],"exit":false,"fields":["name","value"],"at":[{"type":"Declaration","name":"color","do":"setName","args":["background-color"]},{"type":"Declaration","name":"color","do":"setFlag","args":[{"Flag":"important"},true]},{"type":"Ident","source":"red","do":"setValue","args":["blue"]},{"type":"Dimension","do":"setValue","args":[2]},{"type":"Dimension","do":"setName","args":["em"]}]}}: code

```
a{background-color:blue!important;width:2em}
```

## prints {"mode":"minify","visit":{"types":["Declaration","Ident","Dimension"],"exit":false,"fields":["name","value"],"at":[{"type":"Declaration","name":"color","do":"setName","args":["background-color"]},{"type":"Declaration","name":"color","do":"setFlag","args":[{"Flag":"important"},true]},{"type":"Ident","source":"red","do":"setValue","args":["blue"]},{"type":"Dimension","do":"setValue","args":[2]},{"type":"Dimension","do":"setName","args":["em"]}]}}: visits

```
Ident[0,1] name="" value="a"
Declaration[2,11] name="color" value="" !setName !setFlag
Ident[39,42] name="" value="red" !setValue
Declaration[12,21] name="width" value=""
Dimension[18,21] name="px" value=1 !setValue !setName
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":[{"Field":"declarations"},"top:1px"]}]}}: code

```
a{color:red;width:1px;top:1px}
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":[{"Field":"declarations"},"top:1px"]}]}}: map

```
1:0 a{color:red;width:1px;top:1px} <- 1:0
```

## prints {"mode":"minify","map":true,"visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":[{"Field":"declarations"},"top:1px"]}]}}: visits

```
QualifiedRule[0,22] !insert
```
