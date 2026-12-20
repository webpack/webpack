## tokenizes: tokens

```
ident[0,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,16] colon[16,17] whitespace[17,18] ident[18,24] semicolon[24,25] whitespace[25,26] ident[26,42] colon[42,43] whitespace[43,44] function[44,47|44,46] function[47,53|47,52] ident[53,60] colon[60,61] whitespace[61,62] ident[62,67] right-parenthesis[67,68] colon[68,69] whitespace[69,70] ident[70,74] semicolon[74,75] whitespace[75,76] ident[76,80] colon[80,81] whitespace[81,82] ident[82,87] semicolon[87,88] right-parenthesis[88,89] semicolon[89,90] whitespace[90,91] right-curly-bracket[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules: QualifiedRule[0,92] block[7,92]
    prelude[0]: Ident[0,6] value="button"
    prelude[1]: Whitespace[6,7] value=" "
    declarations[0]: Declaration[9,24] name="--state" name[9,16] value[18,24]
      value: Ident[18,24] value="normal"
    declarations[1]: Declaration[26,89] name="background-color" name[26,42] value[44,89]
      value: Function[44,89] name="if" name[44,46]
        value[0]: Function[47,68] name="style" name[47,52]
          value[0]: Ident[53,60] value="--state"
          value[1]: Colon[60,61] value=":"
          value[2]: Whitespace[61,62] value=" "
          value[3]: Ident[62,67] value="hover"
        value[1]: Colon[68,69] value=":"
        value[2]: Whitespace[69,70] value=" "
        value[3]: Ident[70,74] value="gray"
        value[4]: Semicolon[74,75] value=";"
        value[5]: Whitespace[75,76] value=" "
        value[6]: Ident[76,80] value="else"
        value[7]: Colon[80,81] value=":"
        value[8]: Whitespace[81,82] value=" "
        value[9]: Ident[82,87] value="white"
        value[10]: Semicolon[87,88] value=";"
```

## prints {"mode":"beautify"}: code

```
button {
  --state: normal;
  background-color: if(style(--state: hover): gray; else: white;);
}

```

## prints {"mode":"minify"}: code

```
button{--state:normal;background-color:if(style(--state: hover): gray;else: white;)}
```

## prints {"mode":"copy"}: code

```
button { --state: normal; background-color: if(style(--state: hover): gray; else: white;); }
```
