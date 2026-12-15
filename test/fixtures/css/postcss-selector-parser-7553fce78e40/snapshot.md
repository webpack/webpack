## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] colon[5,6] function[6,10|6,9] colon[10,11] function[11,15|11,14] colon[15,16] function[16,20|16,19] colon[20,21] function[21,25|21,24] colon[25,26] function[26,30|26,29] colon[30,31] function[31,35|31,34] colon[35,36] function[36,40|36,39] colon[40,41] function[41,45|41,44] colon[45,46] function[46,50|46,49] colon[50,51] function[51,55|51,54] colon[55,56] function[56,60|56,59] colon[60,61] function[61,65|61,64] colon[65,66] function[66,70|66,69] colon[70,71] function[71,75|71,74] colon[75,76] function[76,80|76,79] colon[80,81] function[81,85|81,84] colon[85,86] function[86,90|86,89] colon[90,91] function[91,95|91,94] colon[95,96] function[96,100|96,99] colon[100,101] function[101,105|101,104] colon[105,106] function[106,110|106,109] colon[110,111] function[111,115|111,114] colon[115,116] function[116,120|116,119] colon[120,121] function[121,125|121,124] colon[125,126] function[126,130|126,129] colon[130,131] function[131,135|131,134] colon[135,136] function[136,140|136,139] colon[140,141] function[141,145|141,144] colon[145,146] function[146,150|146,149] colon[150,151] function[151,155|151,154] colon[155,156] function[156,160|156,159] colon[160,161] function[161,165|161,164] colon[165,166] function[166,170|166,169] colon[170,171] function[171,175|171,174] colon[175,176] function[176,180|176,179] colon[180,181] function[181,185|181,184] colon[185,186] function[186,190|186,189] colon[190,191] function[191,195|191,194] colon[195,196] function[196,200|196,199] ident[200,201] right-parenthesis[201,202] right-parenthesis[202,203] right-parenthesis[203,204] right-parenthesis[204,205] right-parenthesis[205,206] right-parenthesis[206,207] right-parenthesis[207,208] right-parenthesis[208,209] right-parenthesis[209,210] right-parenthesis[210,211] right-parenthesis[211,212] right-parenthesis[212,213] right-parenthesis[213,214] right-parenthesis[214,215] right-parenthesis[215,216] right-parenthesis[216,217] right-parenthesis[217,218] right-parenthesis[218,219] right-parenthesis[219,220] right-parenthesis[220,221] right-parenthesis[221,222] right-parenthesis[222,223] right-parenthesis[223,224] right-parenthesis[224,225] right-parenthesis[225,226] right-parenthesis[226,227] right-parenthesis[227,228] right-parenthesis[228,229] right-parenthesis[229,230] right-parenthesis[230,231] right-parenthesis[231,232] right-parenthesis[232,233] right-parenthesis[233,234] right-parenthesis[234,235] right-parenthesis[235,236] right-parenthesis[236,237] right-parenthesis[237,238] right-parenthesis[238,239] right-parenthesis[239,240] right-parenthesis[240,241] left-curly-bracket[241,242] ident[242,247] colon[247,248] ident[248,251] right-curly-bracket[251,252] end=252
```

## parses: tree

```
Stylesheet[0,252]
  rules: QualifiedRule[0,252] block[241,252]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,241] name="not" name[1,4]
      value[0]: Colon[5,6] value=":"
      value[1]: Function[6,240] name="not" name[6,9]
        value[0]: Colon[10,11] value=":"
        value[1]: Function[11,239] name="not" name[11,14]
          value[0]: Colon[15,16] value=":"
          value[1]: Function[16,238] name="not" name[16,19]
            value[0]: Colon[20,21] value=":"
            value[1]: Function[21,237] name="not" name[21,24]
              value[0]: Colon[25,26] value=":"
              value[1]: Function[26,236] name="not" name[26,29]
                value[0]: Colon[30,31] value=":"
                value[1]: Function[31,235] name="not" name[31,34]
                  value[0]: Colon[35,36] value=":"
                  value[1]: Function[36,234] name="not" name[36,39]
                    value[0]: Colon[40,41] value=":"
                    value[1]: Function[41,233] name="not" name[41,44]
                      value[0]: Colon[45,46] value=":"
                      value[1]: Function[46,232] name="not" name[46,49]
                        value[0]: Colon[50,51] value=":"
                        value[1]: Function[51,231] name="not" name[51,54]
                          value[0]: Colon[55,56] value=":"
                          value[1]: Function[56,230] name="not" name[56,59]
                            value[0]: Colon[60,61] value=":"
                            value[1]: Function[61,229] name="not" name[61,64]
                              value[0]: Colon[65,66] value=":"
                              value[1]: Function[66,228] name="not" name[66,69]
                                value[0]: Colon[70,71] value=":"
                                value[1]: Function[71,227] name="not" name[71,74]
                                  value[0]: Colon[75,76] value=":"
                                  value[1]: Function[76,226] name="not" name[76,79]
                                    value[0]: Colon[80,81] value=":"
                                    value[1]: Function[81,225] name="not" name[81,84]
                                      value[0]: Colon[85,86] value=":"
                                      value[1]: Function[86,224] name="not" name[86,89]
                                        value[0]: Colon[90,91] value=":"
                                        value[1]: Function[91,223] name="not" name[91,94]
                                          value[0]: Colon[95,96] value=":"
                                          value[1]: Function[96,222] name="not" name[96,99]
                                            value[0]: Colon[100,101] value=":"
                                            value[1]: Function[101,221] name="not" name[101,104]
                                              value[0]: Colon[105,106] value=":"
                                              value[1]: Function[106,220] name="not" name[106,109]
                                                value[0]: Colon[110,111] value=":"
                                                value[1]: Function[111,219] name="not" name[111,114]
                                                  value[0]: Colon[115,116] value=":"
                                                  value[1]: Function[116,218] name="not" name[116,119]
                                                    value[0]: Colon[120,121] value=":"
                                                    value[1]: Function[121,217] name="not" name[121,124]
                                                      value[0]: Colon[125,126] value=":"
                                                      value[1]: Function[126,216] name="not" name[126,129]
                                                        value[0]: Colon[130,131] value=":"
                                                        value[1]: Function[131,215] name="not" name[131,134]
                                                          value[0]: Colon[135,136] value=":"
                                                          value[1]: Function[136,214] name="not" name[136,139]
                                                            value[0]: Colon[140,141] value=":"
                                                            value[1]: Function[141,213] name="not" name[141,144]
                                                              value[0]: Colon[145,146] value=":"
                                                              value[1]: Function[146,212] name="not" name[146,149]
                                                                value[0]: Colon[150,151] value=":"
                                                                value[1]: Function[151,211] name="not" name[151,154]
                                                                  value[0]: Colon[155,156] value=":"
                                                                  value[1]: Function[156,210] name="not" name[156,159]
                                                                    value[0]: Colon[160,161] value=":"
                                                                    value[1]: Function[161,209] name="not" name[161,164]
                                                                      value[0]: Colon[165,166] value=":"
                                                                      value[1]: Function[166,208] name="not" name[166,169]
                                                                        value[0]: Colon[170,171] value=":"
                                                                        value[1]: Function[171,207] name="not" name[171,174]
                                                                          value[0]: Colon[175,176] value=":"
                                                                          value[1]: Function[176,206] name="not" name[176,179]
                                                                            value[0]: Colon[180,181] value=":"
                                                                            value[1]: Function[181,205] name="not" name[181,184]
                                                                              value[0]: Colon[185,186] value=":"
                                                                              value[1]: Function[186,204] name="not" name[186,189]
                                                                                value[0]: Colon[190,191] value=":"
                                                                                value[1]: Function[191,203] name="not" name[191,194]
                                                                                  value[0]: Colon[195,196] value=":"
                                                                                  value[1]: Function[196,202] name="not" name[196,199]
                                                                                    value: Ident[200,201] value="a"
    declarations: Declaration[242,251] name="color" name[242,247] value[248,251]
      value: Ident[248,251] value="red"
```

## prints {"mode":"beautify"}: code

```
:not(
  :not(
    :not(
      :not(
        :not(
          :not(
            :not(
              :not(
                :not(
                  :not(
                    :not(
                      :not(
                        :not(
                          :not(
                            :not(
                              :not(
                                :not(
                                  :not(
                                    :not(
                                      :not(
                                        :not(
                                          :not(
                                            :not(
                                              :not(
                                                :not(
                                                  :not(
                                                    :not(
                                                      :not(
                                                        :not(
                                                          :not(
                                                            :not(
                                                              :not(
                                                                :not(
                                                                  :not(
                                                                    :not(
                                                                      :not(
                                                                        :not(
                                                                          :not(
                                                                            :not(
                                                                              :not(
                                                                                a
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
  )
) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(a)))))))))))))))))))))))))))))))))))))))){color:red}
```

## prints {"mode":"copy"}: code

```
:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(a)))))))))))))))))))))))))))))))))))))))){color:red}
```
