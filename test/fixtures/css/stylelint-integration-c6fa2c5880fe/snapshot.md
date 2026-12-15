## tokenizes: tokens

```
whitespace[0,7] comment[7,30|9,28|7,9]/* whitespace[30,37] delim[37,38] ident[38,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] ident[44,51] colon[51,52] whitespace[52,53] warning[60,61]:newline-in-string bad-string[53,60|54,60] whitespace[60,61] warning[65,66]:newline-in-string bad-string[61,65|62,65] whitespace[65,72] comment[72,94|74,92|72,74]/* whitespace[94,99] end=99
```

## parses: tree

```
Stylesheet[0,99]
  rules: QualifiedRule[37,99] block[42,99]
    prelude[0]: Delim[37,38] value="."
    prelude[1]: Ident[38,41] value="foo"
    prelude[2]: Whitespace[41,42] value=" "
    declarations: Declaration[44,99] name="content" name[44,51] value[53,65]
      value[0]: BadString[53,60] value="\"horse " value[54,60]
      value[1]: Whitespace[60,61] value="\n"
      value[2]: BadString[61,65] value="\"; }" value[62,65]
```

## parses: errors

```
warning[60,61]:newline-in-string warning[65,66]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable */
.foo {
  content: "horse 
 "; }
 /* stylelint-enable */;
}

```

## prints {"mode":"minify"}: code

```
.foo{content:"horse 
"; }
}
```

## prints {"mode":"copy"}: code

```

      /* stylelint-disable */
      .foo { content: "horse 
"; }
      /* stylelint-enable */
    
```
