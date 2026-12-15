## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] percentage[16,18|16,17]integer comma[18,19] percentage[19,21|19,20]integer comma[21,22] whitespace[22,23] percentage[23,25|23,24]integer whitespace[25,26] comma[26,27] percentage[27,31|27,30]integer right-parenthesis[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,32]
      value: Function[11,32] name="rgba" name[11,15]
        value[0]: Percentage[16,18] value=0 integer value[16,17]
        value[1]: Comma[18,19] value=","
        value[2]: Percentage[19,21] value=0 integer value[19,20]
        value[3]: Comma[21,22] value=","
        value[4]: Whitespace[22,23] value=" "
        value[5]: Percentage[23,25] value=0 integer value[23,24]
        value[6]: Whitespace[25,26] value="\n"
        value[7]: Comma[26,27] value=","
        value[8]: Percentage[27,31] value=100 integer value[27,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(0%, 0%, 0%, 100%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#000}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(0%,0%, 0%
,100%) }
```
