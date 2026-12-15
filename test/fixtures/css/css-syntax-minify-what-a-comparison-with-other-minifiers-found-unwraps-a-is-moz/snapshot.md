## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] colon[6,7] ident[7,15] right-parenthesis[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[16,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,16] name="is" name[3,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Ident[7,15] value="-moz-foo"
    declarations: Declaration[17,20] name="x" name[17,18] value[19,20]
      value: Number[19,20] value=1 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
.a:is(:-moz-foo) {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:is(:-moz-foo){x:1}
```

## prints {"mode":"copy"}: code

```
.a:is(:-moz-foo){x:1}
```
