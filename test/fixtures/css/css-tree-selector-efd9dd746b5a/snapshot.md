## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,3] colon[3,4] ident[4,9] right-square-bracket[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules[0]: QualifiedRule[0,12] block[10,12]
    prelude: SimpleBlock[0,10] value="["
      value[0]: Ident[1,3] value="ng"
      value[1]: Colon[3,4] value=":"
      value[2]: Ident[4,9] value="cloak"
  rules[1]: QualifiedRule[12,23] block[12,23]
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
[ng:cloak] {
}
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
{color:red}
```

## prints {"mode":"copy"}: code

```
[ng:cloak]{}{color:red}
```
