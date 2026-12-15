## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] semicolon[24,25] ident[25,30] colon[30,31] function[31,34|31,33] function[34,40|34,39] ident[40,43] colon[43,44] number[44,45]integer right-parenthesis[45,46] colon[46,47] ident[47,50] semicolon[50,51] ident[51,55] colon[55,56] ident[56,60] right-parenthesis[60,61] right-curly-bracket[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: AtRule[0,63] name="layer" name[1,6] block[11,63]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    rules: QualifiedRule[12,62] block[14,62]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations[0]: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
      declarations[1]: Declaration[25,61] name="color" name[25,30] value[31,61]
        value: Function[31,61] name="if" name[31,33]
          value[0]: Function[34,46] name="style" name[34,39]
            value[0]: Ident[40,43] value="--x"
            value[1]: Colon[43,44] value=":"
            value[2]: Number[44,45] value=1 integer value[44,45]
          value[1]: Colon[46,47] value=":"
          value[2]: Ident[47,50] value="red"
          value[3]: Semicolon[50,51] value=";"
          value[4]: Ident[51,55] value="else"
          value[5]: Colon[55,56] value=":"
          value[6]: Ident[56,60] value="blue"
```

## prints {"mode":"beautify"}: code

```
@layer base {
  .a {
    color: red;
    color: if(style(--x:1):red;else:blue);
  }
}

```

## prints {"mode":"minify"}: code

```
@layer base{.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer base{.a{color:red;color:if(style(--x:1):red;else:blue)}}
```

## prints {"mode":"copy"}: code

```
@layer base{.a{color:red;color:if(style(--x:1):red;else:blue)}}
```
