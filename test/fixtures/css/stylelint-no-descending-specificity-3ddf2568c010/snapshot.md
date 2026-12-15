## tokenizes: tokens

```
delim[0,1] ident[1,4] delim[4,5] ident[5,8] comma[8,9] whitespace[9,10] delim[10,11] ident[11,14] delim[14,15] ident[15,18] colon[18,19] ident[19,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] at-keyword[27,33|28,33] colon[33,34] whitespace[34,35] ident[35,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,42] delim[42,43] ident[43,46] delim[46,47] ident[47,50] comma[50,51] whitespace[51,52] delim[52,53] ident[53,56] delim[56,57] ident[57,60] colon[60,61] ident[61,66] whitespace[66,67] left-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: QualifiedRule[0,41] block[25,41]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Delim[4,5] value="."
    prelude[3]: Ident[5,8] value="bar"
    prelude[4]: Comma[8,9] value=","
    prelude[5]: Whitespace[9,10] value=" "
    prelude[6]: Delim[10,11] value="."
    prelude[7]: Ident[11,14] value="foo"
    prelude[8]: Delim[14,15] value="."
    prelude[9]: Ident[15,18] value="bar"
    prelude[10]: Colon[18,19] value=":"
    prelude[11]: Ident[19,24] value="focus"
    prelude[12]: Whitespace[24,25] value=" "
    rules: AtRule[27,38] name="mixin" name[28,33]
      prelude[0]: Colon[33,34] value=":"
      prelude[1]: Whitespace[34,35] value=" "
      prelude[2]: Ident[35,38] value="foo"
  rules[1]: QualifiedRule[42,69] block[67,69]
    prelude[0]: Delim[42,43] value="."
    prelude[1]: Ident[43,46] value="baz"
    prelude[2]: Delim[46,47] value="."
    prelude[3]: Ident[47,50] value="bar"
    prelude[4]: Comma[50,51] value=","
    prelude[5]: Whitespace[51,52] value=" "
    prelude[6]: Delim[52,53] value="."
    prelude[7]: Ident[53,56] value="baz"
    prelude[8]: Delim[56,57] value="."
    prelude[9]: Ident[57,60] value="bar"
    prelude[10]: Colon[60,61] value=":"
    prelude[11]: Ident[61,66] value="focus"
    prelude[12]: Whitespace[66,67] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo.bar,
.foo.bar:focus {
  @mixin : foo;
}
.baz.bar,
.baz.bar:focus {
}

```

## prints {"mode":"minify"}: code

```
.foo.bar,.foo.bar:focus{@mixin: foo}
```

## prints {"mode":"copy"}: code

```
.foo.bar, .foo.bar:focus { @mixin: foo; } .baz.bar, .baz.bar:focus {}
```
