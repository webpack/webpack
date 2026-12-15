## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,18] colon[18,19] function[19,23|19,22] ident[23,42] right-parenthesis[42,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,44] block[10,44]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,43] name="padding" name[11,18] value[19,43]
        value: Function[19,43] name="env" name[19,22]
          value: Ident[23,42] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{padding:env(safe-area-inset-top)}}
```
