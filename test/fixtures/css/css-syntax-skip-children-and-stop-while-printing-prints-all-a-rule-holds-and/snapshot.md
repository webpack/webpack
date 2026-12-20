## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# right-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules[0]: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="ff0000" id name[9,15]
  rules[1]: QualifiedRule[16,22] block[17,22]
    prelude: Ident[16,17] value="b"
    declarations: Declaration[18,21] name="c" name[18,19] value[20,21]
      value: Ident[20,21] value="d"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ff0000;
}
b {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}b{c:d}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule","Ident","Hash","Comment"],"exit":true,"at":[{"type":"QualifiedRule","do":"skipChildren"}]}}: visits

```
QualifiedRule[0,16] !skipChildren
/QualifiedRule
QualifiedRule[16,22] !skipChildren
/QualifiedRule
```

## prints {"visit":{"types":["QualifiedRule","Ident","Hash","Comment"],"exit":true,"at":[{"type":"QualifiedRule","do":"skipChildren"}]}}: visits

```
QualifiedRule[0,16] !skipChildren
/QualifiedRule
QualifiedRule[16,22] !skipChildren
/QualifiedRule
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule","Ident","Hash","Comment"],"exit":true,"at":[{"type":"QualifiedRule","do":"skipChildren"}]}}: code

```
a{color:red}b{c:d}
```

## prints {"mode":"copy"}: code

```
a{color:#ff0000}b{c:d}
```
