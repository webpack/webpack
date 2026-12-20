## tokenizes: tokens

```
comment[0,18|2,16|0,2]/* whitespace[18,20] delim[20,21] ident[21,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,31] ident[31,38] colon[38,39] dimension[39,43|39,41|41,43]integer semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] whitespace[46,47] comment[47,58|49,56|47,49]/* whitespace[58,61] delim[61,62] ident[62,65] left-curly-bracket[65,66] ident[66,71] colon[71,72] ident[72,75] whitespace[75,76] right-curly-bracket[76,77] whitespace[77,80] comment[80,96|82,94|80,82]/* whitespace[96,99] at-keyword[99,105|100,105] whitespace[105,106] ident[106,110] whitespace[110,111] ident[111,117] whitespace[117,118] left-curly-bracket[118,119] whitespace[119,122] comment[122,149|124,147|122,124]/* whitespace[149,152] delim[152,153] ident[153,156] whitespace[156,157] left-curly-bracket[157,158] whitespace[158,159] ident[159,166] colon[166,167] whitespace[167,168] ident[168,172] semicolon[172,173] whitespace[173,174] right-curly-bracket[174,175] whitespace[175,179] comment[179,208|181,206|179,181]/* whitespace[208,212] comment[212,226|214,224|212,214]/* whitespace[226,228] delim[228,229] ident[229,232] whitespace[232,233] left-curly-bracket[233,234] whitespace[234,237] ident[237,242] colon[242,243] ident[243,249] semicolon[249,250] whitespace[250,251] right-curly-bracket[251,252] whitespace[252,253] right-curly-bracket[253,254] whitespace[254,255] end=255
```

## parses: tree

```
Stylesheet[18,255]
  rules[0]: QualifiedRule[20,46] block[27,46]
    prelude[0]: Delim[20,21] value="."
    prelude[1]: Ident[21,26] value="class"
    prelude[2]: Whitespace[26,27] value="\n"
    declarations: Declaration[31,43] name="padding" name[31,38] value[39,43]
      value: Dimension[39,43] name="px" value=10 integer name[41,43] value[39,41]
  rules[1]: QualifiedRule[61,77] block[65,77]
    prelude[0]: Delim[61,62] value="."
    prelude[1]: Ident[62,65] value="foo"
    declarations: Declaration[66,76] name="color" name[66,71] value[72,75]
      value: Ident[72,75] value="red"
  rules[2]: AtRule[99,254] name="media" name[100,105] block[118,254]
    prelude[0]: Whitespace[105,106] value=" "
    prelude[1]: Ident[106,110] value="only"
    prelude[2]: Whitespace[110,111] value=" "
    prelude[3]: Ident[111,117] value="screen"
    prelude[4]: Whitespace[117,118] value=" "
    rules[0]: QualifiedRule[152,175] block[157,175]
      prelude[0]: Delim[152,153] value="."
      prelude[1]: Ident[153,156] value="foo"
      prelude[2]: Whitespace[156,157] value=" "
      declarations: Declaration[159,172] name="display" name[159,166] value[168,172]
        value: Ident[168,172] value="none"
    rules[1]: QualifiedRule[228,252] block[233,252]
      prelude[0]: Delim[228,229] value="."
      prelude[1]: Ident[229,232] value="bar"
      prelude[2]: Whitespace[232,233] value=" "
      declarations: Declaration[237,249] name="color" name[237,242] value[243,249]
        value: Ident[243,249] value="yellow"
```

## prints {"mode":"beautify"}: code

```
/**
 * comment
 */

.class {
  padding: 10px;
}
/*comment*/

.foo {
  color: red;
}

/*
  at rule
 */

@media only screen {
  /* inner at rule comment */
  .foo {
    display: none;
  }

  /*
   * another comment
   */
  /* in a row */

  .bar {
    color: yellow;
  }
}

```

## prints {"mode":"minify"}: code

```
.class{padding:10px}.foo{color:red}@media only screen{.foo{display:none}.bar{color:#ff0}}
```

## prints {"mode":"copy"}: code

```
/**
 * comment
 */

.class
{
  padding:10px; }
/*comment*/


.foo{color:red
}


/*
  at rule
 */


@media only screen {
  /* inner at rule comment */
  .foo { display: none; }

  /*
   * another comment
   */
   /* in a row */

.bar {
  color:yellow;
}
}

```
