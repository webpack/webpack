## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] whitespace[9,11] dimension[11,15|11,13|13,15]integer whitespace[15,17] comma[17,18] whitespace[18,20] string[20,26|21,25] whitespace[26,28] function[28,33|28,32] whitespace[33,35] ident[35,36] whitespace[36,38] right-parenthesis[38,39] whitespace[39,41] comma[41,42] whitespace[42,44] percentage[44,47|44,46]integer whitespace[47,49] right-parenthesis[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,50] name="p" name[2,3] value[4,50]
      value: Function[4,50] name="test" name[4,8]
        value[0]: Whitespace[9,11] value="  "
        value[1]: Dimension[11,15] name="px" value=10 integer name[13,15] value[11,13]
        value[2]: Whitespace[15,17] value="  "
        value[3]: Comma[17,18] value=","
        value[4]: Whitespace[18,20] value="  "
        value[5]: String[20,26] value="test" value[21,25]
        value[6]: Whitespace[26,28] value="  "
        value[7]: Function[28,39] name="test" name[28,32]
          value[0]: Whitespace[33,35] value="  "
          value[1]: Ident[35,36] value="x"
          value[2]: Whitespace[36,38] value="  "
        value[8]: Whitespace[39,41] value="  "
        value[9]: Comma[41,42] value=","
        value[10]: Whitespace[42,44] value="  "
        value[11]: Percentage[44,47] value=89 integer value[44,46]
        value[12]: Whitespace[47,49] value="  "
```

## prints {"mode":"beautify"}: code

```
a {
  p: test(10px , 'test' test(x) , 89%);
}
```

## prints {"mode":"minify"}: code

```
a{p:test(10px,"test" test(x),89%)}
```

## prints {"mode":"copy"}: code

```
a{p:test(  10px  ,  'test'  test(  x  )  ,  89%  )}
```
