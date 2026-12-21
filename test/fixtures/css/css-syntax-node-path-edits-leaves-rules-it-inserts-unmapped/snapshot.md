## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="media" name[1,6] block[8,22]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,21] block[10,21]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
        value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
@media x {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media x{a{color:red}}
```

## prints {"mode":"minify","content":"@media x{a{color:red}}","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":["after","b{color:blue}c{color:green}"]}]}}: code

```
@media x{a{color:red}b{color:blue}c{color:green}}
```

## prints {"mode":"minify","content":"@media x{a{color:red}}","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":["after","b{color:blue}c{color:green}"]}]}}: visits

```
QualifiedRule[9,21] !insert
QualifiedRule[22,35]
QualifiedRule[35,49]
```
