## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,43|19,42] dimension[43,48|43,45|45,48]integer comma[48,49] hash[49,58|50,58]# whitespace[58,59] percentage[59,62|59,61]integer comma[62,63] ident[63,66] right-parenthesis[66,67] semicolon[67,68] ident[68,84] colon[84,85] function[85,101|85,100] dimension[101,106|101,103|103,106]integer comma[106,107] hash[107,116|108,116]# whitespace[116,117] percentage[117,120|117,119]integer comma[120,121] ident[121,124] right-parenthesis[124,125] right-curly-bracket[125,126] end=126
```

## parses: tree

```
Stylesheet[0,126]
  rules: QualifiedRule[0,126] block[1,126]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,67] name="background-image" name[2,18] value[19,67]
      value: Function[19,67] name="-webkit-linear-gradient" name[19,42]
        value[0]: Dimension[43,48] name="deg" value=45 integer name[45,48] value[43,45]
        value[1]: Comma[48,49] value=","
        value[2]: Hash[49,58] value="ffffff26" id name[50,58]
        value[3]: Whitespace[58,59] value=" "
        value[4]: Percentage[59,62] value=25 integer value[59,61]
        value[5]: Comma[62,63] value=","
        value[6]: Ident[63,66] value="red"
    declarations[1]: Declaration[68,125] name="background-image" name[68,84] value[85,125]
      value: Function[85,125] name="linear-gradient" name[85,100]
        value[0]: Dimension[101,106] name="deg" value=45 integer name[103,106] value[101,103]
        value[1]: Comma[106,107] value=","
        value[2]: Hash[107,116] value="ffffff26" id name[108,116]
        value[3]: Whitespace[116,117] value=" "
        value[4]: Percentage[117,120] value=25 integer value[117,119]
        value[5]: Comma[120,121] value=","
        value[6]: Ident[121,124] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: -webkit-linear-gradient(45deg, #ffffff26 25%, red);
  background-image: linear-gradient(45deg, #ffffff26 25%, red);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:-webkit-linear-gradient(45deg,#ffffff26 25%,red);background-image:linear-gradient(45deg,#ffffff26 25%,red)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{background-image:linear-gradient(45deg,#ffffff26 25%,red)}
```

## prints {"mode":"copy"}: code

```
a{background-image:-webkit-linear-gradient(45deg,#ffffff26 25%,red);background-image:linear-gradient(45deg,#ffffff26 25%,red)}
```
