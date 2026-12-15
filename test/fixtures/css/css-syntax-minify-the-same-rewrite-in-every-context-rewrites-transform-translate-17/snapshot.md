## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,20] colon[20,21] function[21,31|21,30] dimension[31,34|31,32|32,34]integer comma[34,35] dimension[35,39|35,37|37,39]integer right-parenthesis[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,41] block[10,41]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,40] name="transform" name[11,20] value[21,40]
        value: Function[21,40] name="translate" name[21,30]
          value[0]: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
          value[1]: Comma[34,35] value=","
          value[2]: Dimension[35,39] name="vw" value=-2 integer name[37,39] value[35,37]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    transform: translate(1px, -2vw);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{transform:translate(1px,-2vw)}}
```
