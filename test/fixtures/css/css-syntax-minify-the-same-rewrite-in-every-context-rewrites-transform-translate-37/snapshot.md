## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,20] colon[20,21] function[21,32|21,31] function[32,37|32,36] dimension[37,41|37,38|38,41]integer whitespace[41,42] delim[42,43] whitespace[43,44] percentage[44,46|44,45]integer right-parenthesis[46,47] right-parenthesis[47,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,49] block[10,49]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,48] name="transform" name[11,20] value[21,48]
        value: Function[21,48] name="translateX" name[21,31]
          value: Function[32,47] name="calc" name[32,36]
            value[0]: Dimension[37,41] name="rem" value=1 integer name[38,41] value[37,38]
            value[1]: Whitespace[41,42] value=" "
            value[2]: Delim[42,43] value="-"
            value[3]: Whitespace[43,44] value=" "
            value[4]: Percentage[44,46] value=0 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    transform: translateX(calc(1rem - 0%));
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
.p{&:hover{transform:translateX(calc(1rem - 0%))}}
```
