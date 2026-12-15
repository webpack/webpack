## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="media" name[1,6] block[22,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,21] name="px" value=9 integer name[19,21] value[18,19]
    rules: QualifiedRule[23,35] block[24,35]
      prelude: Ident[23,24] value="a"
      declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
        value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 9px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=9px){a{color:red}}
```

## prints {"skip":{"atRulePrelude":true},"visit":{"types":["AtRule","Ident","Declaration"],"fields":["name","value"],"exit":false}}: visits

```
AtRule[0,36] name="media" value=""
Ident[23,24] name="" value="a"
Declaration[25,34] name="color" value=""
Ident[31,34] name="" value="red"
```

## prints {"mode":"copy"}: code

```
@media (min-width:9px){a{color:red}}
```
