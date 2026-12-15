## tokenizes: tokens

```
comment[0,12|2,10|0,2]/* whitespace[12,13] comment[13,27|15,25|13,15]/* whitespace[27,28] delim[28,29] ident[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] whitespace[33,34] comment[34,60|36,58|34,36]/* whitespace[60,61] comment[61,86|63,84|61,63]/* whitespace[86,87] delim[87,88] ident[88,89] whitespace[89,90] left-curly-bracket[90,91] right-curly-bracket[91,92] whitespace[92,93] comment[93,108|95,106|93,95]/* whitespace[108,109] comment[109,130|111,128|109,111]/* whitespace[130,131] delim[131,132] ident[132,133] whitespace[133,134] left-curly-bracket[134,135] right-curly-bracket[135,136] whitespace[136,137] delim[137,138] ident[138,139] whitespace[139,140] left-curly-bracket[140,141] right-curly-bracket[141,142] whitespace[142,143] comment[143,169|145,167|143,145]/* whitespace[169,170] delim[170,171] ident[171,172] whitespace[172,173] left-curly-bracket[173,174] right-curly-bracket[174,175] whitespace[175,176] at-keyword[176,182|177,182] whitespace[182,183] ident[183,188] whitespace[188,189] left-curly-bracket[189,190] whitespace[190,191] comment[191,204|193,202|191,193]/* whitespace[204,205] comment[205,221|207,219|205,207]/* whitespace[221,222] delim[222,223] ident[223,229] whitespace[229,230] left-curly-bracket[230,231] right-curly-bracket[231,232] whitespace[232,233] right-curly-bracket[233,234] whitespace[234,235] end=235
```

## parses: tree

```
Stylesheet[12,235]
  rules[0]: QualifiedRule[28,33] block[31,33]
    prelude[0]: Delim[28,29] value="."
    prelude[1]: Ident[29,30] value="a"
    prelude[2]: Whitespace[30,31] value=" "
  rules[1]: QualifiedRule[87,92] block[90,92]
    prelude[0]: Delim[87,88] value="."
    prelude[1]: Ident[88,89] value="b"
    prelude[2]: Whitespace[89,90] value=" "
  rules[2]: QualifiedRule[131,136] block[134,136]
    prelude[0]: Delim[131,132] value="."
    prelude[1]: Ident[132,133] value="c"
    prelude[2]: Whitespace[133,134] value=" "
  rules[3]: QualifiedRule[137,142] block[140,142]
    prelude[0]: Delim[137,138] value="."
    prelude[1]: Ident[138,139] value="d"
    prelude[2]: Whitespace[139,140] value=" "
  rules[4]: QualifiedRule[170,175] block[173,175]
    prelude[0]: Delim[170,171] value="."
    prelude[1]: Ident[171,172] value="e"
    prelude[2]: Whitespace[172,173] value=" "
  rules[5]: AtRule[176,234] name="media" name[177,182] block[189,234]
    prelude[0]: Whitespace[182,183] value=" "
    prelude[1]: Ident[183,188] value="print"
    prelude[2]: Whitespace[188,189] value=" "
    rules: QualifiedRule[222,232] block[230,232]
      prelude[0]: Delim[222,223] value="."
      prelude[1]: Ident[223,229] value="inside"
      prelude[2]: Whitespace[229,230] value=" "
```

## prints {"mode":"beautify"}: code

```
/* first
 */ /*! second
 */
.a {
}
/* third
 * BODY
 * END */ /* fourth
 * KEEP BODY */
.b {
}
/* separate
 */
/*! on a new line
 */
.c {
}
.d {
}
/* after a rule
 * BODY */
.e {
}
@media print {
  /* nested
 */ /*! adjacent
 */
  .inside {
  }
}

```

## prints {"mode":"minify"}: code

```
/*! second
 *//*! on a new line
 *//*! adjacent
 */
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
/* first
 */ /*! second
 */
.a {
}
/* third
 * BODY
 * END */ /* fourth
 * KEEP BODY */
.b {
}
/* separate
 */
/*! on a new line
 */
.c {
}
.d {
}
/* after a rule
 * BODY */
.e {
}
@media print {
    /* nested
 */ /*! adjacent
 */
    .inside {
    }
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
.a {
}
.b {
}
.c {
}
.d {
}
.e {
}
@media print {
  .inside {
  }
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
/*! second
 *//*! on a new line
 *//*! adjacent
 */
```

## prints {"mode":"copy"}: code

```
/* first
 */ /*! second
 */ .a {}
/* third
 * BODY
 * END */ /* fourth
 * KEEP BODY */ .b {}
/* separate
 */
/*! on a new line
 */
.c {}
.d {} /* after a rule
 * BODY */ .e {}
@media print { /* nested
 */ /*! adjacent
 */ .inside {} }

```
