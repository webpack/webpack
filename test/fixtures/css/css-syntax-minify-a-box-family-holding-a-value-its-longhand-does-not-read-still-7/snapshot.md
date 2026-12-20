## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,23|19,22] number[23,24]integer whitespace[24,25] number[25,26]integer whitespace[26,27] number[27,28]integer right-parenthesis[28,29] semicolon[29,30] ident[30,48] colon[48,49] ident[49,61] semicolon[61,62] ident[62,81] colon[81,82] hash[82,86|83,86]# semicolon[86,87] ident[87,104] colon[104,105] ident[105,108] right-curly-bracket[108,109] end=109
```

## parses: tree

```
Stylesheet[0,109]
  rules: QualifiedRule[0,109] block[1,109]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,29] name="border-top-color" name[2,18] value[19,29]
      value: Function[19,29] name="rgb" name[19,22]
        value[0]: Number[23,24] value=1 integer value[23,24]
        value[1]: Whitespace[24,25] value=" "
        value[2]: Number[25,26] value=2 integer value[25,26]
        value[3]: Whitespace[26,27] value=" "
        value[4]: Number[27,28] value=3 integer value[27,28]
    declarations[1]: Declaration[30,61] name="border-right-color" name[30,48] value[49,61]
      value: Ident[49,61] value="currentColor"
    declarations[2]: Declaration[62,86] name="border-bottom-color" name[62,81] value[82,86]
      value: Hash[82,86] value="fff" id name[83,86]
    declarations[3]: Declaration[87,108] name="border-left-color" name[87,104] value[105,108]
      value: Ident[105,108] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-color: rgb(1 2 3);
  border-right-color: currentColor;
  border-bottom-color: #fff;
  border-left-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:#010203 currentcolor#fff red}
```

## prints {"mode":"copy"}: code

```
a{border-top-color:rgb(1 2 3);border-right-color:currentColor;border-bottom-color:#fff;border-left-color:red}
```
