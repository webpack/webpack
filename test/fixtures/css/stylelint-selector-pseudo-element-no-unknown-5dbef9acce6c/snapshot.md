## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,15] comma[15,16] whitespace[16,17] colon[17,18] colon[18,19] ident[19,38] comma[38,39] whitespace[39,40] colon[40,41] colon[41,42] function[42,56|42,55] ident[56,66] right-parenthesis[66,67] whitespace[67,68] left-curly-bracket[68,69] whitespace[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[68,71]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,15] value="scroll-marker"
    prelude[3]: Comma[15,16] value=","
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: Colon[17,18] value=":"
    prelude[6]: Colon[18,19] value=":"
    prelude[7]: Ident[19,38] value="scroll-marker-group"
    prelude[8]: Comma[38,39] value=","
    prelude[9]: Whitespace[39,40] value=" "
    prelude[10]: Colon[40,41] value=":"
    prelude[11]: Colon[41,42] value=":"
    prelude[12]: Function[42,67] name="scroll-button" name[42,55]
      value: Ident[56,66] value="inline-end"
    prelude[13]: Whitespace[67,68] value=" "
```

## prints {"mode":"beautify"}: code

```
::scroll-marker,
::scroll-marker-group,
::scroll-button(inline-end) {
}

```

## prints {"mode":"copy"}: code

```
::scroll-marker, ::scroll-marker-group, ::scroll-button(inline-end) { }
```
