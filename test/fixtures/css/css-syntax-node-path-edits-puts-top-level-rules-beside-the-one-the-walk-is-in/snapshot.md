## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,18] block[13,18]
    prelude: Ident[12,13] value="b"
    declarations: Declaration[14,17] name="x" name[14,15] value[16,17]
      value: Ident[16,17] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
b {
  x: y;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}b{x:y}
```

## prints {"mode":"copy"}: code

```
a{color:red}b{x:y}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"a{color:red}","do":"insert","args":["after","c{z:1}"]}]}}: code

```
a{color:red}c{z:1}b{x:y}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"a{color:red}","do":"insert","args":["after","c{z:1}"]}]}}: visits

```
QualifiedRule[0,12] !insert
QualifiedRule[18,24]
QualifiedRule[12,18]
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"a{color:red}","do":"insert","args":["before","@media print{c{z:1}}"]}]}}: code

```
@media print{c{z:1}}a{color:red}b{x:y}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"a{color:red}","do":"insert","args":["before","@media print{c{z:1}}"]}]}}: visits

```
QualifiedRule[0,12] !insert
QualifiedRule[31,37]
QualifiedRule[12,18]
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"a{color:red}","do":"replace","with":"c{z:1}d{w:2}"}]}}: code

```
c{z:1}d{w:2}b{x:y}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"a{color:red}","do":"replace","with":"c{z:1}d{w:2}"}]}}: visits

```
QualifiedRule[0,12] !replace
QualifiedRule[18,24]
QualifiedRule[24,30]
QualifiedRule[12,18]
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"a{color:red}","do":"remove"}]}}: code

```
b{x:y}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"a{color:red}","do":"remove"}]}}: visits

```
QualifiedRule[0,12] !remove
QualifiedRule[12,18]
```
