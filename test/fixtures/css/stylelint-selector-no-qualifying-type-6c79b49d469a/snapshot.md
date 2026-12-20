## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,10] right-square-bracket[10,11] colon[11,12] function[12,15|12,14] ident[15,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: SimpleBlock[0,11] value="["
      value: Ident[1,10] value="attribute"
    prelude[1]: Colon[11,12] value=":"
    prelude[2]: Function[12,17] name="is" name[12,14]
      value: Ident[15,16] value="a"
    prelude[3]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
[attribute]:is(a) {
}

```

## prints {"mode":"copy"}: code

```
[attribute]:is(a) {}
```
