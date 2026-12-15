## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,18] colon[18,19] dimension[19,22|19,20|20,22]integer semicolon[22,23] ident[23,30] colon[30,31] function[31,35|31,34] ident[35,54] right-parenthesis[54,55] right-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,56] block[10,56]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,22] name="padding" name[11,18] value[19,22]
        value: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      declarations[1]: Declaration[23,55] name="padding" name[23,30] value[31,55]
        value: Function[31,55] name="env" name[31,34]
          value: Ident[35,54] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    padding: 1px;
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{padding:1px;padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{padding:1px;padding:env(safe-area-inset-top)}}
```
