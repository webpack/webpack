## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,5|2,4] left-square-bracket[5,6] ident[6,15] right-square-bracket[15,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,17] name="is" name[2,4]
      value: SimpleBlock[5,16] value="["
        value: Ident[6,15] value="attribute"
    prelude[3]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a:is([attribute]) {
}

```

## prints {"mode":"copy"}: code

```
a:is([attribute]) {}
```
