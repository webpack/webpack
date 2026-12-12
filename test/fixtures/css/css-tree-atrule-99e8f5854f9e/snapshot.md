## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,9] ident[9,10] whitespace[10,12] comma[12,13] whitespace[13,15] ident[15,16] whitespace[16,18] function[18,20|18,19] whitespace[20,22] number[22,23]integer whitespace[23,27] number[27,28]integer whitespace[28,30] right-parenthesis[30,31] whitespace[31,33] left-curly-bracket[33,34] whitespace[34,36] ident[36,37] whitespace[37,39] left-curly-bracket[39,40] whitespace[40,42] ident[42,43] whitespace[43,45] colon[45,46] whitespace[46,48] ident[48,49] whitespace[49,51] right-curly-bracket[51,52] whitespace[52,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="atrule" name[1,7] block[33,55]
    prelude[0]: Whitespace[7,9] value="  "
    prelude[1]: Ident[9,10] value="x"
    prelude[2]: Whitespace[10,12] value="  "
    prelude[3]: Comma[12,13] value=","
    prelude[4]: Whitespace[13,15] value="  "
    prelude[5]: Ident[15,16] value="y"
    prelude[6]: Whitespace[16,18] value="  "
    prelude[7]: Function[18,31] name="f" name[18,19]
      value[0]: Whitespace[20,22] value="  "
      value[1]: Number[22,23] value=1 integer value[22,23]
      value[2]: Whitespace[23,27] value="    "
      value[3]: Number[27,28] value=2 integer value[27,28]
      value[4]: Whitespace[28,30] value="  "
    prelude[8]: Whitespace[31,33] value="  "
    rules: QualifiedRule[36,52] block[39,52]
      prelude[0]: Ident[36,37] value="s"
      prelude[1]: Whitespace[37,39] value="  "
      declarations: Declaration[42,51] name="p" name[42,43] value[48,49]
        value: Ident[48,49] value="v"
```

## prints {"mode":"beautify"}: code

```
@atrule x , y f(  1    2  ) {
  s {
    p: v;
  }
}
```

## prints {"mode":"minify"}: code

```
@atrule x,y f(1 2){s{p:v}}
```

## prints {"mode":"copy"}: code

```
@atrule  x  ,  y  f(  1    2  )  {  s  {  p  :  v  }  }
```
