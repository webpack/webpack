## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] colon[6,7] ident[7,13] right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[14,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,14] name="is" name[3,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Ident[7,13] value="before"
    declarations: Declaration[15,18] name="x" name[15,16] value[17,18]
      value: Number[17,18] value=1 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
.a:is(:before) {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:is(:before){x:1}
```

## prints {"mode":"copy"}: code

```
.a:is(:before){x:1}
```
