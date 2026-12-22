## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# semicolon[15,16] ident[16,26] colon[26,27] dimension[27,30|27,28|28,30]integer right-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="ff0000" id name[9,15]
    declarations[1]: Declaration[16,30] name="margin-top" name[16,26] value[27,30]
      value: Dimension[27,30] name="px" value=1 integer name[28,30] value[27,28]
  rules[1]: QualifiedRule[31,43] block[32,43]
    prelude: Ident[31,32] value="b"
    declarations: Declaration[33,42] name="color" name[33,38] value[39,42]
      value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ff0000;
  margin-top: 1px;
}
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;margin-top:1px}b{color:red}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a{color:blue;margin-top:1px}b{color:red}
```

## prints {"mode":"minify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[8,15] !replace
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"fields":["name"],"exit":false,"at":[{"type":"Declaration","name":"margin-top","do":"replace","with":"padding:2px"}]}}: code

```
a{color:red;padding:2px}b{color:red}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"fields":["name"],"exit":false,"at":[{"type":"Declaration","name":"margin-top","do":"replace","with":"padding:2px"}]}}: visits

```
Declaration[2,15] name="color"
Declaration[16,30] name="margin-top" !replace
Declaration[43,54] name="padding"
Declaration[33,42] name="color"
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"fields":["source"],"exit":false,"at":[{"type":"QualifiedRule","source":"b","do":"replace","with":"i{x:y}"}]}}: code

```
a{color:red;margin-top:1px}i{x:y}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"fields":["source"],"exit":false,"at":[{"type":"QualifiedRule","source":"b","do":"replace","with":"i{x:y}"}]}}: visits

```
QualifiedRule[0,31] source="a{color:#ff0000;margin-top:1px}"
QualifiedRule[31,43] source="b{color:red}" !replace
QualifiedRule[43,49] source="i{x:y}"
```

## prints {"mode":"beautify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: code

```
a {
  color: blue;
  margin-top: 1px;
}
b {
  color: red;
}

```

## prints {"mode":"beautify","visit":{"types":["Hash"],"exit":false,"at":[{"type":"Hash","do":"replace","with":"blue"}]}}: visits

```
Hash[8,15] !replace
```

## prints {"mode":"copy"}: code

```
a{color:#ff0000;margin-top:1px}b{color:red}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"margin-top","do":"replace","with":"padding:2px"}]}}: code

```
a{color:red;padding:2px}b{color:red}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"margin-top","do":"replace","with":"padding:2px"}]}}: visits

```
Declaration[2,15]
Declaration[16,30] !replace
Declaration[43,54]
Declaration[33,42]
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"b{color:red}","do":"replace","with":"i{x:y}"}]}}: code

```
a{color:red;margin-top:1px}i{x:y}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"b{color:red}","do":"replace","with":"i{x:y}"}]}}: visits

```
QualifiedRule[0,31]
QualifiedRule[31,43] !replace
QualifiedRule[43,49]
```
