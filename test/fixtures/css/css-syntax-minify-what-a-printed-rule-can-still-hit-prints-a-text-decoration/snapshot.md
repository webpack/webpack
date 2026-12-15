## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] ident[23,32] semicolon[32,33] ident[33,54] colon[54,55] ident[55,60] semicolon[60,61] ident[61,82] colon[82,83] ident[83,86] semicolon[86,87] ident[87,112] colon[112,113] dimension[113,116|113,114|114,116]integer right-curly-bracket[116,117] end=117
```

## parses: tree

```
Stylesheet[0,117]
  rules: QualifiedRule[0,117] block[1,117]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="text-decoration-line" name[2,22] value[23,32]
      value: Ident[23,32] value="underline"
    declarations[1]: Declaration[33,60] name="text-decoration-style" name[33,54] value[55,60]
      value: Ident[55,60] value="solid"
    declarations[2]: Declaration[61,86] name="text-decoration-color" name[61,82] value[83,86]
      value: Ident[83,86] value="red"
    declarations[3]: Declaration[87,116] name="text-decoration-thickness" name[87,112] value[113,116]
      value: Dimension[113,116] name="px" value=1 integer name[114,116] value[113,114]
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration-line: underline;
  text-decoration-style: solid;
  text-decoration-color: red;
  text-decoration-thickness: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline red 1px}
```

## prints {"environment":{"browsers":["safari 12"]},"mode":"minify"}: code

```
a{text-decoration:underline;-webkit-text-decoration-style:solid;text-decoration-style:solid;-webkit-text-decoration-color:red;text-decoration-color:red;text-decoration-thickness:1px}
```

## prints {"mode":"copy"}: code

```
a{text-decoration-line:underline;text-decoration-style:solid;text-decoration-color:red;text-decoration-thickness:1px}
```
