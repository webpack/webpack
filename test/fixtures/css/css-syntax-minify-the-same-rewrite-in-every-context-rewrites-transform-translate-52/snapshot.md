## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,20] colon[20,21] function[21,32|21,31] function[32,37|32,36] percentage[37,39|37,38]integer whitespace[39,40] delim[40,41] whitespace[41,42] dimension[42,45|42,43|43,45]integer right-parenthesis[45,46] right-parenthesis[46,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,48] block[10,48]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,47] name="transform" name[11,20] value[21,47]
        value: Function[21,47] name="translateZ" name[21,31]
          value: Function[32,46] name="calc" name[32,36]
            value[0]: Percentage[37,39] value=0 integer value[37,38]
            value[1]: Whitespace[39,40] value=" "
            value[2]: Delim[40,41] value="+"
            value[3]: Whitespace[41,42] value=" "
            value[4]: Dimension[42,45] name="px" value=1 integer name[43,45] value[42,43]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    transform: translateZ(calc(0% + 1px));
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{transform:translateZ(calc(0% + 1px))}}
```
