## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,9] right-parenthesis[9,10] colon[10,11] ident[11,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,10] name="is" name[1,3]
      value: Ident[4,9] value="label"
    prelude[2]: Colon[10,11] value=":"
    prelude[3]: Ident[11,18] value="enabled"
    prelude[4]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(label):enabled {
}

```

## prints {"mode":"copy"}: code

```
:is(label):enabled {}
```
