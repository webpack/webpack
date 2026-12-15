## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,33|16,32] ident[33,39] comma[39,40] whitespace[40,41] number[41,42]integer whitespace[42,43] percentage[43,46|43,45]integer comma[46,47] whitespace[47,48] number[48,49]integer whitespace[49,50] percentage[50,54|50,53]integer comma[54,55] whitespace[55,56] function[56,61|56,60] ident[61,66] right-parenthesis[66,67] comma[67,68] whitespace[68,69] function[69,80|69,79] number[80,83]number comma[83,84] whitespace[84,85] ident[85,91] right-parenthesis[91,92] comma[92,93] whitespace[93,94] function[94,97|94,96] ident[97,100] right-parenthesis[100,101] right-parenthesis[101,102] semicolon[102,103] whitespace[103,104] right-curly-bracket[104,105] end=105
```

## parses: tree

```
Stylesheet[0,105]
  rules: QualifiedRule[0,105] block[2,105]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,102] name="background" name[4,14] value[16,102]
      value: Function[16,102] name="-webkit-gradient" name[16,32]
        value[0]: Ident[33,39] value="linear"
        value[1]: Comma[39,40] value=","
        value[2]: Whitespace[40,41] value=" "
        value[3]: Number[41,42] value=0 integer value[41,42]
        value[4]: Whitespace[42,43] value=" "
        value[5]: Percentage[43,46] value=50 integer value[43,45]
        value[6]: Comma[46,47] value=","
        value[7]: Whitespace[47,48] value=" "
        value[8]: Number[48,49] value=0 integer value[48,49]
        value[9]: Whitespace[49,50] value=" "
        value[10]: Percentage[50,54] value=100 integer value[50,53]
        value[11]: Comma[54,55] value=","
        value[12]: Whitespace[55,56] value=" "
        value[13]: Function[56,67] name="from" name[56,60]
          value: Ident[61,66] value="white"
        value[14]: Comma[67,68] value=","
        value[15]: Whitespace[68,69] value=" "
        value[16]: Function[69,92] name="color-stop" name[69,79]
          value[0]: Number[80,83] value=0.5 value[80,83]
          value[1]: Comma[83,84] value=","
          value[2]: Whitespace[84,85] value=" "
          value[3]: Ident[85,91] value="yellow"
        value[17]: Comma[92,93] value=","
        value[18]: Whitespace[93,94] value=" "
        value[19]: Function[94,101] name="to" name[94,96]
          value: Ident[97,100] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: -webkit-gradient(
    linear,
    0 50%,
    0 100%,
    from(white),
    color-stop(0.5, yellow),
    to(red)
  );
}

```

## prints {"mode":"minify"}: code

```
a{background:-webkit-gradient(linear,0 50%,0 100%,from(white),color-stop(.5,yellow),to(red))}
```

## prints {"mode":"copy"}: code

```
a { background: -webkit-gradient(linear, 0 50%, 0 100%, from(white), color-stop(0.5, yellow), to(red)); }
```
