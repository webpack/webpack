## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] colon[5,6] function[6,10|6,9] colon[10,11] function[11,15|11,14] colon[15,16] function[16,20|16,19] colon[20,21] function[21,25|21,24] colon[25,26] function[26,30|26,29] colon[30,31] function[31,35|31,34] colon[35,36] function[36,40|36,39] colon[40,41] function[41,45|41,44] colon[45,46] function[46,50|46,49] ident[50,51] right-parenthesis[51,52] right-parenthesis[52,53] right-parenthesis[53,54] right-parenthesis[54,55] right-parenthesis[55,56] right-parenthesis[56,57] right-parenthesis[57,58] right-parenthesis[58,59] right-parenthesis[59,60] right-parenthesis[60,61] left-curly-bracket[61,62] ident[62,67] colon[67,68] ident[68,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: QualifiedRule[0,72] block[61,72]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,61] name="not" name[1,4]
      value[0]: Colon[5,6] value=":"
      value[1]: Function[6,60] name="not" name[6,9]
        value[0]: Colon[10,11] value=":"
        value[1]: Function[11,59] name="not" name[11,14]
          value[0]: Colon[15,16] value=":"
          value[1]: Function[16,58] name="not" name[16,19]
            value[0]: Colon[20,21] value=":"
            value[1]: Function[21,57] name="not" name[21,24]
              value[0]: Colon[25,26] value=":"
              value[1]: Function[26,56] name="not" name[26,29]
                value[0]: Colon[30,31] value=":"
                value[1]: Function[31,55] name="not" name[31,34]
                  value[0]: Colon[35,36] value=":"
                  value[1]: Function[36,54] name="not" name[36,39]
                    value[0]: Colon[40,41] value=":"
                    value[1]: Function[41,53] name="not" name[41,44]
                      value[0]: Colon[45,46] value=":"
                      value[1]: Function[46,52] name="not" name[46,49]
                        value: Ident[50,51] value="a"
    declarations: Declaration[62,71] name="color" name[62,67] value[68,71]
      value: Ident[68,71] value="red"
```

## prints {"mode":"beautify"}: code

```
:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(a)))))))))) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(a)))))))))){color:red}
```

## prints {"mode":"copy"}: code

```
:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(a)))))))))){color:red}
```
