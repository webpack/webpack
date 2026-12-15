## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,18] ident[18,34] whitespace[34,35] left-parenthesis[35,36] whitespace[36,37] ident[37,46] colon[46,47] dimension[47,51|47,49|49,51]integer whitespace[51,54] right-parenthesis[54,55] whitespace[55,58] semicolon[58,59] whitespace[59,61] at-keyword[61,67|62,67] whitespace[67,68] left-parenthesis[68,69] whitespace[69,75] ident[75,91] whitespace[91,95] right-parenthesis[95,96] left-curly-bracket[96,97] whitespace[97,98] delim[98,99] ident[99,103] left-curly-bracket[103,104] ident[104,109] colon[109,110] ident[110,114] semicolon[114,115] right-curly-bracket[115,116] whitespace[116,117] right-curly-bracket[117,118] whitespace[118,119] end=119
```

## parses: tree

```
Stylesheet[0,119]
  rules[0]: AtRule[0,58] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,18] value="     "
    prelude[1]: Ident[18,34] value="--small-viewport"
    prelude[2]: Whitespace[34,35] value=" "
    prelude[3]: SimpleBlock[35,55] value="("
      value[0]: Whitespace[36,37] value=" "
      value[1]: Ident[37,46] value="max-width"
      value[2]: Colon[46,47] value=":"
      value[3]: Dimension[47,51] name="em" value=30 integer name[49,51] value[47,49]
      value[4]: Whitespace[51,54] value="   "
    prelude[4]: Whitespace[55,58] value="\n\n\n"
  rules[1]: AtRule[61,118] name="media" name[62,67] block[96,118]
    prelude[0]: Whitespace[67,68] value=" "
    prelude[1]: SimpleBlock[68,96] value="("
      value[0]: Whitespace[69,75] value="      "
      value[1]: Ident[75,91] value="--small-viewport"
      value[2]: Whitespace[91,95] value="    "
    rules: QualifiedRule[98,116] block[103,116]
      prelude[0]: Delim[98,99] value="."
      prelude[1]: Ident[99,103] value="rule"
      declarations: Declaration[104,114] name="color" name[104,109] value[110,114]
        value: Ident[110,114] value="blue"
```

## prints {"mode":"beautify"}: code

```
@custom-media --small-viewport ( max-width:30em   );
@media (      --small-viewport    ) {
  .rule {
    color: blue;
  }
}
```

## prints {"mode":"minify"}: code

```
@custom-media --small-viewport (width<=30em);@media (--small-viewport){.rule{color:blue}}
```

## prints {"mode":"copy"}: code

```
@custom-media     --small-viewport ( max-width:30em   )


;

@media (      --small-viewport    ){
.rule{color:blue;}
}

```
