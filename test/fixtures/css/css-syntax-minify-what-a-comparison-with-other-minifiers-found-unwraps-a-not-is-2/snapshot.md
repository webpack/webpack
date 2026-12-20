## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,9] right-parenthesis[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[10,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,10] name="not" name[3,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,9] value="b"
    declarations: Declaration[11,14] name="x" name[11,12] value[13,14]
      value: Number[13,14] value=1 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
.a:not(.b) {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:not(.b){x:1}
```

## prints {"mode":"copy"}: code

```
.a:not(.b){x:1}
```
