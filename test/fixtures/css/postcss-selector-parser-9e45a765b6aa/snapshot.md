## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,15] right-square-bracket[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude: SimpleBlock[0,16] value="["
      value: Ident[1,15] value="ng:cloak"
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
[ng\00003acloak] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[ng\00003acloak]{color:red}
```

## prints {"mode":"copy"}: code

```
[ng\00003acloak]{color:red}
```
