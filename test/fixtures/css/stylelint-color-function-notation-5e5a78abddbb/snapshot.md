## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] function[16,20|16,19] ident[20,23] comma[23,24] whitespace[24,25] number[25,27]integer right-parenthesis[27,28] comma[28,29] whitespace[29,30] function[30,34|30,33] ident[34,37] right-parenthesis[37,38] comma[38,39] whitespace[39,40] function[40,44|40,43] ident[44,47] right-parenthesis[47,48] comma[48,49] whitespace[49,50] number[50,53]number right-parenthesis[53,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,54] name="color" name[4,9] value[11,54]
      value: Function[11,54] name="rgba" name[11,15]
        value[0]: Function[16,28] name="var" name[16,19]
          value[0]: Ident[20,23] value="--r"
          value[1]: Comma[23,24] value=","
          value[2]: Whitespace[24,25] value=" "
          value[3]: Number[25,27] value=20 integer value[25,27]
        value[1]: Comma[28,29] value=","
        value[2]: Whitespace[29,30] value=" "
        value[3]: Function[30,38] name="var" name[30,33]
          value: Ident[34,37] value="--g"
        value[4]: Comma[38,39] value=","
        value[5]: Whitespace[39,40] value=" "
        value[6]: Function[40,48] name="var" name[40,43]
          value: Ident[44,47] value="--b"
        value[7]: Comma[48,49] value=","
        value[8]: Whitespace[49,50] value=" "
        value[9]: Number[50,53] value=0.6 value[50,53]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(var(--r, 20), var(--g), var(--b), 0.6);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgba(var(--r,20),var(--g),var(--b),.6)}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(var(--r, 20), var(--g), var(--b), 0.6); }
```
