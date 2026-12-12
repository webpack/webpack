## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,7] ident[7,8] whitespace[8,10] comma[10,11] whitespace[11,13] ident[13,14] whitespace[14,16] function[16,18|16,17] whitespace[18,20] number[20,21]integer whitespace[21,23] delim[23,24] whitespace[24,26] number[26,27]integer whitespace[27,29] right-parenthesis[29,30] whitespace[30,32] left-curly-bracket[32,33] whitespace[33,35] ident[35,36] whitespace[36,38] colon[38,39] whitespace[39,41] ident[41,42] whitespace[42,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="test" name[1,5] block[32,45]
    prelude[0]: Whitespace[5,7] value="  "
    prelude[1]: Ident[7,8] value="x"
    prelude[2]: Whitespace[8,10] value="  "
    prelude[3]: Comma[10,11] value=","
    prelude[4]: Whitespace[11,13] value="  "
    prelude[5]: Ident[13,14] value="y"
    prelude[6]: Whitespace[14,16] value="  "
    prelude[7]: Function[16,30] name="x" name[16,17]
      value[0]: Whitespace[18,20] value="  "
      value[1]: Number[20,21] value=1 integer value[20,21]
      value[2]: Whitespace[21,23] value="  "
      value[3]: Delim[23,24] value="+"
      value[4]: Whitespace[24,26] value="  "
      value[5]: Number[26,27] value=2 integer value[26,27]
      value[6]: Whitespace[27,29] value="  "
    prelude[8]: Whitespace[30,32] value="  "
    declarations: Declaration[35,44] name="p" name[35,36] value[41,42]
      value: Ident[41,42] value="v"
```

## prints {"mode":"beautify"}: code

```
@test x , y x(  1  +  2  ) {
  p: v;
}
```

## prints {"mode":"minify"}: code

```
@test x,y x(1 + 2){p:v}
```

## prints {"mode":"copy"}: code

```
@test  x  ,  y  x(  1  +  2  )  {  p  :  v  }
```
