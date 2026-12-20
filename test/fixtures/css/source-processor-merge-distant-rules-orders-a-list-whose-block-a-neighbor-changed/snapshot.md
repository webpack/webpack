## tokenizes: tokens

```
ident[0,1] comma[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,9] colon[9,10] ident[10,14] right-curly-bracket[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,15] block[3,15]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Ident[2,3] value="c"
    declarations: Declaration[4,14] name="color" name[4,9] value[10,14]
      value: Ident[10,14] value="blue"
  rules[1]: QualifiedRule[15,27] block[16,27]
    prelude: Ident[15,16] value="b"
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
  rules[2]: QualifiedRule[27,39] block[28,39]
    prelude: Ident[27,28] value="c"
    declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
b,
c {
  color: blue;
}
b {
  color: red;
}
c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
b,c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":false}: code

```
b,c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
b,c{color:red}
```

## prints {"mode":"copy"}: code

```
b,c{color:blue}b{color:red}c{color:red}
```
