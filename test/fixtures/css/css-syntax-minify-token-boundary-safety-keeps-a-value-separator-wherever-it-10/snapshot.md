## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,7|3,6] delim[7,8] ident[8,9] whitespace[9,10] delim[10,11] ident[11,12] right-parenthesis[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[13,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,13] name="not" name[3,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,9] value="b"
      value[2]: Whitespace[9,10] value=" "
      value[3]: Delim[10,11] value="."
      value[4]: Ident[11,12] value="c"
    declarations: Declaration[14,17] name="d" name[14,15] value[16,17]
      value: Number[16,17] value=1 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
.a:not(.b .c) {
  d: 1;
}

```

## prints {"mode":"minify"}: code

```
.a:not(.b .c){d:1}
```

## prints {"mode":"copy"}: code

```
.a:not(.b .c){d:1}
```
