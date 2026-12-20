## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,24|10,24] left-curly-bracket[24,25] delim[25,26] ident[26,31] colon[31,32] ident[32,38] left-curly-bracket[38,39] ident[39,46] colon[46,47] percentage[47,49|47,48]integer right-curly-bracket[49,50] right-curly-bracket[50,51] at-keyword[51,66|52,66] left-curly-bracket[66,67] delim[67,68] ident[68,80] colon[80,81] ident[81,88] whitespace[88,89] delim[89,90] whitespace[90,91] delim[91,92] ident[92,97] left-curly-bracket[97,98] ident[98,105] colon[105,106] percentage[106,108|106,107]integer right-curly-bracket[108,109] right-curly-bracket[109,110] right-curly-bracket[110,111] end=111
```

## parses: tree

```
Stylesheet[0,111]
  rules: AtRule[0,111] name="layer" name[1,6] block[8,111]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="u"
    rules[0]: AtRule[9,51] name="starting-style" name[10,24] block[24,51]
      rules: QualifiedRule[25,50] block[38,50]
        prelude[0]: Delim[25,26] value="."
        prelude[1]: Ident[26,31] value="modal"
        prelude[2]: Colon[31,32] value=":"
        prelude[3]: Ident[32,38] value="target"
        declarations: Declaration[39,49] name="opacity" name[39,46] value[47,49]
          value: Percentage[47,49] value=0 integer value[47,48]
    rules[1]: AtRule[51,110] name="starting-style" name[52,66] block[66,110]
      rules: QualifiedRule[67,109] block[97,109]
        prelude[0]: Delim[67,68] value="."
        prelude[1]: Ident[68,80] value="modal-toggle"
        prelude[2]: Colon[80,81] value=":"
        prelude[3]: Ident[81,88] value="checked"
        prelude[4]: Whitespace[88,89] value=" "
        prelude[5]: Delim[89,90] value="+"
        prelude[6]: Whitespace[90,91] value=" "
        prelude[7]: Delim[91,92] value="."
        prelude[8]: Ident[92,97] value="modal"
        declarations: Declaration[98,108] name="opacity" name[98,105] value[106,108]
          value: Percentage[106,108] value=0 integer value[106,107]
```

## prints {"mode":"beautify"}: code

```
@layer u {
  @starting-style {
    .modal:target {
      opacity: 0%;
    }
  }
  @starting-style {
    .modal-toggle:checked + .modal {
      opacity: 0%;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@layer u{@starting-style{.modal-toggle:checked+.modal,.modal:target{opacity:0}}}
```

## prints {"mode":"copy"}: code

```
@layer u{@starting-style{.modal:target{opacity:0%}}@starting-style{.modal-toggle:checked + .modal{opacity:0%}}}
```
