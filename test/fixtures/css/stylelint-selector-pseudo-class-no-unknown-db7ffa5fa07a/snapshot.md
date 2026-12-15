## tokenizes: tokens

```
colon[0,1] ident[1,23] comma[23,24] whitespace[24,25] colon[25,26] function[26,54|26,53] right-parenthesis[54,55] whitespace[55,56] left-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[56,58]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,23] value="active-view-transition"
    prelude[2]: Comma[23,24] value=","
    prelude[3]: Whitespace[24,25] value=" "
    prelude[4]: Colon[25,26] value=":"
    prelude[5]: Function[26,55] name="active-view-transition-type" name[26,53]
    prelude[6]: Whitespace[55,56] value=" "
```

## prints {"mode":"beautify"}: code

```
:active-view-transition,
:active-view-transition-type() {
}

```

## prints {"mode":"copy"}: code

```
:active-view-transition, :active-view-transition-type() {}
```
