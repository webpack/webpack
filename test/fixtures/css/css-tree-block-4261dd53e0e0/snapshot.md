## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] ident[4,6] whitespace[6,8] colon[8,9] whitespace[9,11] ident[11,13] whitespace[13,15] semicolon[15,16] whitespace[16,18] ident[18,20] whitespace[20,22] colon[22,23] whitespace[23,25] ident[25,27] whitespace[27,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[4,15] name="p0" name[4,6] value[11,13]
      value: Ident[11,13] value="v0"
    declarations[1]: Declaration[18,29] name="p1" name[18,20] value[25,27]
      value: Ident[25,27] value="v1"
```

## prints {"mode":"beautify"}: code

```
a {
  p0: v0;
  p1: v1;
}

```

## prints {"mode":"minify"}: code

```
a{p0:v0;p1:v1}
```

## prints {"mode":"copy"}: code

```
a{  p0  :  v0  ;  p1  :  v1  }
```
