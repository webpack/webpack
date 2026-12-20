## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] percentage[15,17|15,16]integer comma[17,18] percentage[18,20|18,19]integer comma[20,21] whitespace[21,22] percentage[22,24|22,23]integer right-parenthesis[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="color" name[4,9] value[11,25]
      value: Function[11,25] name="rgb" name[11,14]
        value[0]: Percentage[15,17] value=0 integer value[15,16]
        value[1]: Comma[17,18] value=","
        value[2]: Percentage[18,20] value=0 integer value[18,19]
        value[3]: Comma[20,21] value=","
        value[4]: Whitespace[21,22] value=" "
        value[5]: Percentage[22,24] value=0 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(0%, 0%, 0%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#000}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(0%,0%, 0%) }
```
