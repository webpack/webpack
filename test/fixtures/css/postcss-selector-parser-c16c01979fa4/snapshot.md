## tokenizes: tokens

```
length 74808, sha256 4b4881e690303e8b
colon[0,1] function[1,5|1,4] colon[5,6] function[6,10|6,9] colon[10,11] function[11,15|11,14] colon[15,16] function[16,20|16,19] colon[20,21] function[21,25|21,24] colon[25,26] function[26,30|26,29] c
…
arenthesis[5998,5999] right-parenthesis[5999,6000] right-parenthesis[6000,6001] left-curly-bracket[6001,6002] ident[6002,6007] colon[6007,6008] ident[6008,6011] right-curly-bracket[6011,6012] end=6012
```

## parses: tree

```
length 2101127, sha256 7d1cdfe9c1820267
Stylesheet[0,6012]
  rules: QualifiedRule[0,6012] block[6001,6012]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,6001] name="not" name[1,4]
      value[0]: Colon[5,6] value=":"
     
…
                                      value: Ident[5000,5001] value="a"
    declarations: Declaration[6002,6011] name="color" name[6002,6007] value[6008,6011]
      value: Ident[6008,6011] value="red"
```

## prints {"mode":"beautify"}: code

```
length 2008020, sha256 8e7ac21841ef53ec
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
                      :n
…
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
length 6012, sha256 2b5bd2488a2fcf7e
:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(
…
))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))){color:red}
```

## prints {"mode":"copy"}: code

```
length 6012, sha256 2b5bd2488a2fcf7e
:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(:not(
…
))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))){color:red}
```
