## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] semicolon[5,6] delim[6,7] colon[7,8] ident[8,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
    declarations[1]: Declaration[18,21] name="f" name[18,19] value[20,21]
      value: Ident[20,21] value="g"
    rules: QualifiedRule[6,18] block[13,18]
      prelude[0]: Delim[6,7] value="&"
      prelude[1]: Colon[7,8] value=":"
      prelude[2]: Ident[8,13] value="hover"
      declarations: Declaration[14,17] name="d" name[14,15] value[16,17]
        value: Ident[16,17] value="e"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
  &:hover {
    d: e;
  }
  f: g;
}

```

## prints {"mode":"minify"}: code

```
a{b:c;&:hover{d:e}f:g}
```

## prints {"mode":"copy"}: code

```
a{b:c;&:hover{d:e}f:g}
```

## prints {"mode":"beautify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"a{b:c;&:hover{d:e}f:g}","do":"insert","args":[{"Field":"declarations"},"z:1"]}]}}: code

```
a {
  b: c;
  &:hover {
    d: e;
  }
  f: g;
  z: 1;
}

```

## prints {"mode":"beautify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","source":"a{b:c;&:hover{d:e}f:g}","do":"insert","args":[{"Field":"declarations"},"z:1"]}]}}: visits

```
QualifiedRule[0,22] !insert
QualifiedRule[6,18]
```
