## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,15] colon[15,16] warning[20,21]:newline-in-string bad-string[16,20|17,20] whitespace[20,21] semicolon[21,22] ident[22,23] colon[23,24] ident[24,25] right-curly-bracket[25,26] whitespace[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,21] name="--x" name[12,15] value[16,20]
      value: BadString[16,20] value="\"abc" value[17,20]
    declarations[2]: Declaration[22,25] name="b" name[22,23] value[24,25]
      value: Ident[24,25] value="c"
```

## parses: errors

```
warning[20,21]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  --x: "abc
;
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;--x:"abc
;b:c}
```

## prints {"mode":"beautify","visit":{"types":["Declaration"],"fields":["name"],"at":[{"type":"Declaration","name":"color","do":"replace","with":"color:blue"}]}}: code

```
a {
  color: blue;
  --x: "abc
;
  b: c;
}

```

## prints {"mode":"beautify","visit":{"types":["Declaration"],"fields":["name"],"at":[{"type":"Declaration","name":"color","do":"replace","with":"color:blue"}]}}: visits

```
Declaration[2,11] name="color" !replace
Declaration[27,37] name="color"
/Declaration
Declaration[12,21] name="--x"
/Declaration
Declaration[22,25] name="b"
/Declaration
```

## prints {"mode":"copy"}: code

```
a{color:red;--x:"abc
;b:c}

```
