## tokenizes: tokens

```
whitespace[0,7] comment[7,45|9,43|7,9]/* whitespace[45,52] delim[52,53] ident[53,56] whitespace[56,57] left-curly-bracket[57,58] whitespace[58,59] ident[59,66] colon[66,67] whitespace[67,68] warning[75,76]:newline-in-string bad-string[68,75|69,75] whitespace[75,76] warning[80,81]:newline-in-string bad-string[76,80|77,80] whitespace[80,87] comment[87,124|89,122|87,89]/* whitespace[124,129] end=129
```

## parses: tree

```
Stylesheet[0,129]
  rules: QualifiedRule[52,129] block[57,129]
    prelude[0]: Delim[52,53] value="."
    prelude[1]: Ident[53,56] value="foo"
    prelude[2]: Whitespace[56,57] value=" "
    declarations: Declaration[59,129] name="content" name[59,66] value[68,80]
      value[0]: BadString[68,75] value="\"horse " value[69,75]
      value[1]: Whitespace[75,76] value="\n"
      value[2]: BadString[76,80] value="\"; }" value[77,80]
```

## parses: errors

```
warning[75,76]:newline-in-string warning[80,81]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable block-no-empty */
.foo {
  content: "horse 
 "; }
 /* stylelint-enable block-no-empty */;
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

      /* stylelint-disable block-no-empty */
      .foo { content: "horse 
"; }
      /* stylelint-enable block-no-empty */
    
```
