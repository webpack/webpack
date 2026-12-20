## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,6|4,5] function[6,8|6,7] function[8,10|8,9] function[10,12|10,11] function[12,14|12,13] function[14,16|14,15] function[16,18|16,17] function[18,20|18,19] function[20,22|20,21] function[22,24|22,23] function[24,26|24,25] function[26,28|26,27] function[28,30|28,29] function[30,32|30,31] function[32,34|32,33] function[34,36|34,35] function[36,38|36,37] function[38,40|38,39] function[40,42|40,41] function[42,44|42,43] function[44,46|44,45] function[46,48|46,47] function[48,50|48,49] function[50,52|50,51] function[52,54|52,53] function[54,56|54,55] function[56,58|56,57] function[58,60|58,59] function[60,62|60,61] function[62,64|62,63] function[64,66|64,65] function[66,68|66,67] function[68,70|68,69] function[70,72|70,71] function[72,74|72,73] function[74,76|74,75] function[76,78|76,77] function[78,80|78,79] function[80,82|80,81] function[82,84|82,83] right-parenthesis[84,85] right-parenthesis[85,86] right-parenthesis[86,87] right-parenthesis[87,88] right-parenthesis[88,89] right-parenthesis[89,90] right-parenthesis[90,91] right-parenthesis[91,92] right-parenthesis[92,93] right-parenthesis[93,94] right-parenthesis[94,95] right-parenthesis[95,96] right-parenthesis[96,97] right-parenthesis[97,98] right-parenthesis[98,99] right-parenthesis[99,100] right-parenthesis[100,101] right-parenthesis[101,102] right-parenthesis[102,103] right-parenthesis[103,104] right-parenthesis[104,105] right-parenthesis[105,106] right-parenthesis[106,107] right-parenthesis[107,108] right-parenthesis[108,109] right-parenthesis[109,110] right-parenthesis[110,111] right-parenthesis[111,112] right-parenthesis[112,113] right-parenthesis[113,114] right-parenthesis[114,115] right-parenthesis[115,116] right-parenthesis[116,117] right-parenthesis[117,118] right-parenthesis[118,119] right-parenthesis[119,120] right-parenthesis[120,121] right-parenthesis[121,122] right-parenthesis[122,123] right-parenthesis[123,124] right-curly-bracket[124,125] end=125
```

## parses: tree

```
Stylesheet[0,125]
  rules: QualifiedRule[0,125] block[1,125]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,124] name="b" name[2,3] value[4,124]
      value: Function[4,124] name="f" name[4,5]
        value: Function[6,123] name="f" name[6,7]
          value: Function[8,122] name="f" name[8,9]
            value: Function[10,121] name="f" name[10,11]
              value: Function[12,120] name="f" name[12,13]
                value: Function[14,119] name="f" name[14,15]
                  value: Function[16,118] name="f" name[16,17]
                    value: Function[18,117] name="f" name[18,19]
                      value: Function[20,116] name="f" name[20,21]
                        value: Function[22,115] name="f" name[22,23]
                          value: Function[24,114] name="f" name[24,25]
                            value: Function[26,113] name="f" name[26,27]
                              value: Function[28,112] name="f" name[28,29]
                                value: Function[30,111] name="f" name[30,31]
                                  value: Function[32,110] name="f" name[32,33]
                                    value: Function[34,109] name="f" name[34,35]
                                      value: Function[36,108] name="f" name[36,37]
                                        value: Function[38,107] name="f" name[38,39]
                                          value: Function[40,106] name="f" name[40,41]
                                            value: Function[42,105] name="f" name[42,43]
                                              value: Function[44,104] name="f" name[44,45]
                                                value: Function[46,103] name="f" name[46,47]
                                                  value: Function[48,102] name="f" name[48,49]
                                                    value: Function[50,101] name="f" name[50,51]
                                                      value: Function[52,100] name="f" name[52,53]
                                                        value: Function[54,99] name="f" name[54,55]
                                                          value: Function[56,98] name="f" name[56,57]
                                                            value: Function[58,97] name="f" name[58,59]
                                                              value: Function[60,96] name="f" name[60,61]
                                                                value: Function[62,95] name="f" name[62,63]
                                                                  value: Function[64,94] name="f" name[64,65]
                                                                    value: Function[66,93] name="f" name[66,67]
                                                                      value: Function[68,92] name="f" name[68,69]
                                                                        value: Function[70,91] name="f" name[70,71]
                                                                          value: Function[72,90] name="f" name[72,73]
                                                                            value: Function[74,89] name="f" name[74,75]
                                                                              value: Function[76,88] name="f" name[76,77]
                                                                                value: Function[78,87] name="f" name[78,79]
                                                                                  value: Function[80,86] name="f" name[80,81]
                                                                                    value: Function[82,85] name="f" name[82,83]
```

## prints {"mode":"beautify"}: code

```
a {
  b: f(
    f(
      f(
        f(
          f(
            f(
              f(
                f(
                  f(
                    f(
                      f(
                        f(
                          f(
                            f(
                              f(
                                f(
                                  f(
                                    f(
                                      f(
                                        f(
                                          f(
                                            f(
                                              f(
                                                f(
                                                  f(
                                                    f(
                                                      f(
                                                        f(
                                                          f(
                                                            f(
                                                              f(
                                                                f(
                                                                  f(
                                                                    f(
                                                                      f(
                                                                        f(
                                                                          f(
                                                                            f(
                                                                              f(
                                                                                f()
                                                                              )
                                                                            )
                                                                          )
                                                                        )
                                                                      )
                                                                    )
                                                                  )
                                                                )
                                                              )
                                                            )
                                                          )
                                                        )
                                                      )
                                                    )
                                                  )
                                                )
                                              )
                                            )
                                          )
                                        )
                                      )
                                    )
                                  )
                                )
                              )
                            )
                          )
                        )
                      )
                    )
                  )
                )
              )
            )
          )
        )
      )
    )
  );
}

```

## prints {"mode":"minify"}: code

```
a{b:f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f())))))))))))))))))))))))))))))))))))))))}
```

## prints {"mode":"copy"}: code

```
a{b:f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f(f())))))))))))))))))))))))))))))))))))))))}
```
