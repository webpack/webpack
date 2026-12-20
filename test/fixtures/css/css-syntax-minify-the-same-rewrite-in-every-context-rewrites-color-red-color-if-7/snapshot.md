## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] semicolon[26,27] ident[27,32] colon[32,33] function[33,36|33,35] function[36,42|36,41] ident[42,45] colon[45,46] number[46,47]integer right-parenthesis[47,48] colon[48,49] ident[49,52] semicolon[52,53] ident[53,57] colon[57,58] ident[58,62] right-parenthesis[62,63] right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: AtRule[0,65] name="scope" name[1,6] block[13,65]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,64] block[16,64]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations[0]: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
      declarations[1]: Declaration[27,63] name="color" name[27,32] value[33,63]
        value: Function[33,63] name="if" name[33,35]
          value[0]: Function[36,48] name="style" name[36,41]
            value[0]: Ident[42,45] value="--x"
            value[1]: Colon[45,46] value=":"
            value[2]: Number[46,47] value=1 integer value[46,47]
          value[1]: Colon[48,49] value=":"
          value[2]: Ident[49,52] value="red"
          value[3]: Semicolon[52,53] value=";"
          value[4]: Ident[53,57] value="else"
          value[5]: Colon[57,58] value=":"
          value[6]: Ident[58,62] value="blue"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    color: red;
    color: if(style(--x:1):red;else:blue);
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{color:red;color:if(style(--x:1):red;else:blue)}}
```
