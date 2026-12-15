## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,24|10,24] left-curly-bracket[24,25] delim[25,26] ident[26,38] colon[38,39] ident[39,46] delim[46,47] delim[47,48] ident[48,53] comma[53,54] delim[54,55] ident[55,60] colon[60,61] ident[61,67] left-curly-bracket[67,68] ident[68,75] colon[75,76] number[76,77]integer right-curly-bracket[77,78] right-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: AtRule[0,80] name="layer" name[1,6] block[8,80]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="u"
    rules: AtRule[9,79] name="starting-style" name[10,24] block[24,79]
      rules: QualifiedRule[25,78] block[67,78]
        prelude[0]: Delim[25,26] value="."
        prelude[1]: Ident[26,38] value="modal-toggle"
        prelude[2]: Colon[38,39] value=":"
        prelude[3]: Ident[39,46] value="checked"
        prelude[4]: Delim[46,47] value="+"
        prelude[5]: Delim[47,48] value="."
        prelude[6]: Ident[48,53] value="modal"
        prelude[7]: Comma[53,54] value=","
        prelude[8]: Delim[54,55] value="."
        prelude[9]: Ident[55,60] value="modal"
        prelude[10]: Colon[60,61] value=":"
        prelude[11]: Ident[61,67] value="target"
        declarations: Declaration[68,77] name="opacity" name[68,75] value[76,77]
          value: Number[76,77] value=0 integer value[76,77]
```

## prints {"mode":"beautify"}: code

```
@layer u {
  @starting-style {
    .modal-toggle:checked + .modal,
    .modal:target {
      opacity: 0;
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
@layer u{@starting-style{.modal-toggle:checked+.modal,.modal:target{opacity:0}}}
```
