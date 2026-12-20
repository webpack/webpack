## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,20] comma[20,21] whitespace[21,22] hash[22,29|23,29]# comma[29,30] whitespace[30,31] function[31,35|31,34] number[35,38]integer comma[38,39] whitespace[39,40] number[40,43]integer comma[43,44] whitespace[44,45] number[45,46]integer right-parenthesis[46,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,47] name="something" name[4,13] value[15,47]
      value[0]: Ident[15,20] value="black"
      value[1]: Comma[20,21] value=","
      value[2]: Whitespace[21,22] value=" "
      value[3]: Hash[22,29] value="fff1a1" id name[23,29]
      value[4]: Comma[29,30] value=","
      value[5]: Whitespace[30,31] value=" "
      value[6]: Function[31,47] name="rgb" name[31,34]
        value[0]: Number[35,38] value=250 integer value[35,38]
        value[1]: Comma[38,39] value=","
        value[2]: Whitespace[39,40] value=" "
        value[3]: Number[40,43] value=250 integer value[40,43]
        value[4]: Comma[43,44] value=","
        value[5]: Whitespace[44,45] value=" "
        value[6]: Number[45,46] value=0 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  something: black, #fff1a1, rgb(250, 250, 0);
}

```

## prints {"mode":"minify"}: code

```
a{something:black,#fff1a1,#fafa00}
```

## prints {"mode":"copy"}: code

```
a { something: black, #fff1a1, rgb(250, 250, 0); }
```
