## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,20] colon[20,21] function[21,31|21,30] dimension[31,35|31,32|32,35]integer right-parenthesis[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,37] block[10,37]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,36] name="transform" name[11,20] value[21,36]
        value: Function[21,36] name="translate" name[21,30]
          value: Dimension[31,35] name="rem" value=1 integer name[32,35] value[31,32]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    transform: translate(1rem);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{transform:translate(1rem)}}
```
