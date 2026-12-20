## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,7|3,6] colon[7,8] function[8,11|8,10] delim[11,12] ident[12,13] right-parenthesis[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[15,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,15] name="not" name[3,6]
      value[0]: Colon[7,8] value=":"
      value[1]: Function[8,14] name="is" name[8,10]
        value[0]: Delim[11,12] value="."
        value[1]: Ident[12,13] value="b"
    declarations: Declaration[16,19] name="x" name[16,17] value[18,19]
      value: Number[18,19] value=1 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
.a:not(:is(.b)) {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:not(.b){x:1}
```

## prints {"mode":"copy"}: code

```
.a:not(:is(.b)){x:1}
```
