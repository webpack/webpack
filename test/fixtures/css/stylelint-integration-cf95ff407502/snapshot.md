## tokenizes: tokens

```
whitespace[0,7] comment[7,48|9,46|7,9]/* whitespace[48,55] delim[55,56] ident[56,59] whitespace[59,60] left-curly-bracket[60,61] whitespace[61,62] ident[62,69] colon[69,70] whitespace[70,71] warning[78,79]:newline-in-string bad-string[71,78|72,78] whitespace[78,79] warning[83,84]:newline-in-string bad-string[79,83|80,83] whitespace[83,90] comment[90,130|92,128|90,92]/* whitespace[130,135] end=135
```

## parses: tree

```
Stylesheet[0,135]
  rules: QualifiedRule[55,135] block[60,135]
    prelude[0]: Delim[55,56] value="."
    prelude[1]: Ident[56,59] value="foo"
    prelude[2]: Whitespace[59,60] value=" "
    declarations: Declaration[62,135] name="content" name[62,69] value[71,83]
      value[0]: BadString[71,78] value="\"horse " value[72,78]
      value[1]: Whitespace[78,79] value="\n"
      value[2]: BadString[79,83] value="\"; }" value[80,83]
```

## parses: errors

```
warning[78,79]:newline-in-string warning[83,84]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable string-no-newline */
.foo {
  content: "horse 
 "; }
 /* stylelint-enable string-no-newline */;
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

      /* stylelint-disable string-no-newline */
      .foo { content: "horse 
"; }
      /* stylelint-enable string-no-newline */
    
```
