## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] whitespace[6,7] ident[7,8] comma[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] ident[12,13] semicolon[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="--x" name[2,5] value[7,13]
      value[0]: Ident[7,8] value="a"
      value[1]: Comma[8,9] value=","
      value[2]: Whitespace[9,10] value=" "
      value[3]: Ident[10,11] value="b"
      value[4]: Whitespace[11,12] value=" "
      value[5]: Ident[12,13] value="c"
    declarations[1]: Declaration[14,17] name="b" name[14,15] value[16,17]
      value: Ident[16,17] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: a, b c;
  b: x;
}

```

## prints {"mode":"minify"}: code

```
a{--x:a,b c;b:x}
```

## prints {"mode":"minify","visit":{"types":["Comma","Whitespace"],"exit":false,"at":[{"type":"Comma","do":"replace","with":" / "},{"type":"Whitespace","do":"remove"}]}}: code

```
a{--x:a / bc;b:x}
```

## prints {"mode":"minify","visit":{"types":["Comma","Whitespace"],"exit":false,"at":[{"type":"Comma","do":"replace","with":" / "},{"type":"Whitespace","do":"remove"}]}}: visits

```
Comma[8,9] !replace
Whitespace[18,19]
Whitespace[20,21]
Whitespace[9,10] !remove
Whitespace[11,12] !remove
```

## prints {"mode":"copy"}: code

```
a{--x: a, b c;b:x}
```
