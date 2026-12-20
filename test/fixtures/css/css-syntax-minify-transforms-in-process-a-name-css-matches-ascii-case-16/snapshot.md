## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] ident[6,7] colon[7,8] ident[8,13] right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] ident[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[14,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,14] name="NOT" name[2,5]
      value[0]: Ident[6,7] value="b"
      value[1]: Colon[7,8] value=":"
      value[2]: Ident[8,13] value="HOVER"
    declarations: Declaration[15,18] name="c" name[15,16] value[17,18]
      value: Ident[17,18] value="d"
```

## prints {"mode":"beautify"}: code

```
a:not(b:hover) {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
a:not(b:hover){c:d}
```

## prints {"mode":"copy"}: code

```
a:NOT(b:HOVER){c:d}
```
