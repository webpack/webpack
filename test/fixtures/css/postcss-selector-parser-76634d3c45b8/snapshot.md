## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] right-square-bracket[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] delim[10,11] left-square-bracket[11,12] ident[12,16] right-square-bracket[16,17] whitespace[17,18] delim[18,19] colon[19,20] function[20,24|20,23] delim[24,25] delim[25,26] ident[26,31] right-parenthesis[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[32,43]
    prelude[0]: SimpleBlock[0,7] value="["
      value: Ident[1,6] value="class"
    prelude[1]: Whitespace[7,8] value=" "
    prelude[2]: Delim[8,9] value="+"
    prelude[3]: Whitespace[9,10] value=" "
    prelude[4]: Delim[10,11] value="*"
    prelude[5]: SimpleBlock[11,17] value="["
      value: Ident[12,16] value="href"
    prelude[6]: Whitespace[17,18] value=" "
    prelude[7]: Delim[18,19] value="*"
    prelude[8]: Colon[19,20] value=":"
    prelude[9]: Function[20,32] name="not" name[20,23]
      value[0]: Delim[24,25] value="*"
      value[1]: Delim[25,26] value="."
      value[2]: Ident[26,31] value="green"
    declarations: Declaration[33,42] name="color" name[33,38] value[39,42]
      value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
[class] + *[href] *:not(*.green) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[class]+[href] :not(.green){color:red}
```

## prints {"mode":"copy"}: code

```
[class] + *[href] *:not(*.green){color:red}
```
