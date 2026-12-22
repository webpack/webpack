## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="media" name[1,6] block[25,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=100 integer name[22,24] value[19,22]
    rules: QualifiedRule[26,38] block[27,38]
      prelude: Ident[26,27] value="a"
      declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
        value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 100px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=100px){a{color:red}}
```

## prints {"mode":"minify","visit":{"types":["Ident"],"fields":["source"],"exit":false,"at":[{"type":"Ident","source":"min-width","do":"replace","with":"max-width"}]}}: code

```
@media (width<=100px){a{color:red}}
```

## prints {"mode":"minify","visit":{"types":["Ident"],"fields":["source"],"exit":false,"at":[{"type":"Ident","source":"min-width","do":"replace","with":"max-width"}]}}: visits

```
Ident[8,17] source="min-width" !replace
Ident[39,48] source="max-width"
Ident[26,27] source="a"
Ident[34,37] source="red"
```

## prints {"mode":"copy"}: code

```
@media (min-width: 100px){a{color:red}}
```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","source":"min-width","do":"replace","with":"max-width"}]}}: code

```
@media (width<=100px){a{color:red}}
```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","source":"min-width","do":"replace","with":"max-width"}]}}: visits

```
Ident[8,17] !replace
Ident[39,48]
Ident[26,27]
Ident[34,37]
```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","source":"min-width","do":"setValue","args":["max-width"]}]}}: code

```
@media (width<=100px){a{color:red}}
```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","source":"min-width","do":"setValue","args":["max-width"]}]}}: visits

```
Ident[8,17] !setValue
Ident[26,27]
Ident[34,37]
```
