## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] delim[6,7] ident[7,8] whitespace[8,9] delim[9,10] ident[10,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[12,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,12] name="is" name[3,5]
      value[0]: Delim[6,7] value="."
      value[1]: Ident[7,8] value="b"
      value[2]: Whitespace[8,9] value=" "
      value[3]: Delim[9,10] value="."
      value[4]: Ident[10,11] value="c"
    declarations: Declaration[13,16] name="x" name[13,14] value[15,16]
      value: Number[15,16] value=1 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
.a:is(.b .c) {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:is(.b .c){x:1}
```

## prints {"mode":"copy"}: code

```
.a:is(.b .c){x:1}
```
