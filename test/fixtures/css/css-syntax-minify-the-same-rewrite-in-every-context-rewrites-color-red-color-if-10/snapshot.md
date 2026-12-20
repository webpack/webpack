## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] semicolon[20,21] ident[21,26] colon[26,27] function[27,30|27,29] function[30,36|30,35] ident[36,39] colon[39,40] number[40,41]integer right-parenthesis[41,42] colon[42,43] ident[43,46] semicolon[46,47] ident[47,51] colon[51,52] ident[52,56] right-parenthesis[56,57] right-curly-bracket[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[2,59]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,58] block[10,58]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,20] name="color" name[11,16] value[17,20]
        value: Ident[17,20] value="red"
      declarations[1]: Declaration[21,57] name="color" name[21,26] value[27,57]
        value: Function[27,57] name="if" name[27,29]
          value[0]: Function[30,42] name="style" name[30,35]
            value[0]: Ident[36,39] value="--x"
            value[1]: Colon[39,40] value=":"
            value[2]: Number[40,41] value=1 integer value[40,41]
          value[1]: Colon[42,43] value=":"
          value[2]: Ident[43,46] value="red"
          value[3]: Semicolon[46,47] value=";"
          value[4]: Ident[47,51] value="else"
          value[5]: Colon[51,52] value=":"
          value[6]: Ident[52,56] value="blue"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    color: red;
    color: if(style(--x:1):red;else:blue);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{color:red;color:if(style(--x:1):red;else:blue)}}
```
