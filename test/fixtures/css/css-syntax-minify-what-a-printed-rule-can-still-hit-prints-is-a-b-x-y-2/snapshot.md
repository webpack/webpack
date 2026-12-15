## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,5] right-parenthesis[5,6] whitespace[6,7] ident[7,8] colon[8,9] left-curly-bracket[9,10] ident[10,11] colon[11,12] ident[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[9,14]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,6] name="is" name[1,3]
      value: Ident[4,5] value="a"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Ident[7,8] value="b"
    prelude[4]: Colon[8,9] value=":"
    declarations: Declaration[10,13] name="x" name[10,11] value[12,13]
      value: Ident[12,13] value="y"
```

## prints {"mode":"beautify"}: code

```
:is(a) b: {
  x: y;
}

```

## prints {"mode":"minify"}: code

```
a b:{x:y}
```

## prints {"mode":"copy"}: code

```
:is(a) b:{x:y}
```
