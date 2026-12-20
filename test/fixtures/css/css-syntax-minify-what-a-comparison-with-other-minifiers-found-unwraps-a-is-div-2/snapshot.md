## tokenizes: tokens

```
ident[0,1] whitespace[1,2] colon[2,3] function[3,6|3,5] ident[6,9] right-parenthesis[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[10,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,10] name="is" name[3,5]
      value: Ident[6,9] value="div"
    declarations: Declaration[11,14] name="x" name[11,12] value[13,14]
      value: Number[13,14] value=1 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
a :is(div) {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
a div{x:1}
```

## prints {"mode":"copy"}: code

```
a :is(div){x:1}
```
