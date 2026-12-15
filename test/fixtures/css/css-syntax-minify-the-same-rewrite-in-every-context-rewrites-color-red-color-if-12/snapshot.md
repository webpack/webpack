## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] percentage[13,15|13,14]integer left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] semicolon[25,26] ident[26,31] colon[31,32] function[32,35|32,34] function[35,41|35,40] ident[41,44] colon[44,45] number[45,46]integer right-parenthesis[46,47] colon[47,48] ident[48,51] semicolon[51,52] ident[52,56] colon[56,57] ident[57,61] right-parenthesis[61,62] right-curly-bracket[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: AtRule[0,64] name="keyframes" name[1,10] block[12,64]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,63] block[15,63]
      prelude: Percentage[13,15] value=0 integer value[13,14]
      declarations[0]: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
      declarations[1]: Declaration[26,62] name="color" name[26,31] value[32,62]
        value: Function[32,62] name="if" name[32,34]
          value[0]: Function[35,47] name="style" name[35,40]
            value[0]: Ident[41,44] value="--x"
            value[1]: Colon[44,45] value=":"
            value[2]: Number[45,46] value=1 integer value[45,46]
          value[1]: Colon[47,48] value=":"
          value[2]: Ident[48,51] value="red"
          value[3]: Semicolon[51,52] value=";"
          value[4]: Ident[52,56] value="else"
          value[5]: Colon[56,57] value=":"
          value[6]: Ident[57,61] value="blue"
```

## prints {"mode":"beautify"}: code

```
@keyframes k {
  0% {
    color: red;
    color: if(style(--x:1):red;else:blue);
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes k{0%{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@keyframes k{0%{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"copy"}: code

```
@keyframes k{0%{color:red;color:if(style(--x:1):red;else:blue)}}
```
