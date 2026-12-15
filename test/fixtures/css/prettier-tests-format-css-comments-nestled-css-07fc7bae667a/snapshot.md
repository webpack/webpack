## tokenizes: tokens

```
comment[0,23|2,21|0,2]/* comment[23,94|25,92|23,25]/* whitespace[94,95] delim[95,96] ident[96,99] whitespace[99,100] left-curly-bracket[100,101] whitespace[101,104] ident[104,111] colon[111,112] whitespace[112,113] ident[113,118] semicolon[118,119] whitespace[119,120] right-curly-bracket[120,121] whitespace[121,122] end=122
```

## parses: tree

```
Stylesheet[94,122]
  rules: QualifiedRule[95,121] block[100,121]
    prelude[0]: Delim[95,96] value="."
    prelude[1]: Ident[96,99] value="foo"
    prelude[2]: Whitespace[99,100] value=" "
    declarations: Declaration[104,118] name="display" name[104,111] value[113,118]
      value: Ident[113,118] value="block"
```

## prints {"mode":"beautify"}: code

```
/*
 * First comment
 */ /*!
 * Second glued comment start with ! and followed with CSS Rule
 */
.foo {
  display: block;
}

```

## prints {"mode":"minify"}: code

```
/*!
 * Second glued comment start with ! and followed with CSS Rule
 */.foo{display:block}
```

## prints {"mode":"copy"}: code

```
/*
 * First comment
 *//*!
 * Second glued comment start with ! and followed with CSS Rule
 */
.foo {
  display: block;
}

```
