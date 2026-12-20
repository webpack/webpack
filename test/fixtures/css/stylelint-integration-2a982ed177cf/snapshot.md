## tokenizes: tokens

```
whitespace[0,7] comment[7,48|9,46|7,9]/* whitespace[48,55] delim[55,56] ident[56,59] whitespace[59,60] left-curly-bracket[60,61] whitespace[61,62] ident[62,69] colon[69,70] whitespace[70,71] warning[78,79]:newline-in-string bad-string[71,78|72,78] whitespace[78,79] warning[83,84]:newline-in-string bad-string[79,83|80,83] whitespace[83,90] comment[90,130|92,128|90,92]/* whitespace[130,137] delim[137,138] ident[138,141] whitespace[141,142] left-curly-bracket[142,143] whitespace[143,144] ident[144,151] colon[151,152] whitespace[152,153] warning[160,161]:newline-in-string bad-string[153,160|154,160] whitespace[160,161] warning[165,166]:newline-in-string bad-string[161,165|162,165] whitespace[165,170] end=170
```

## parses: tree

```
Stylesheet[0,170]
  rules: QualifiedRule[55,170] block[60,170]
    prelude[0]: Delim[55,56] value="."
    prelude[1]: Ident[56,59] value="foo"
    prelude[2]: Whitespace[59,60] value=" "
    rules: QualifiedRule[62,170] block[142,170]
      prelude[0]: Ident[62,69] value="content"
      prelude[1]: Colon[69,70] value=":"
      prelude[2]: Whitespace[70,71] value=" "
      prelude[3]: BadString[71,78] value="\"horse " value[72,78]
      prelude[4]: Whitespace[78,79] value="\n"
      prelude[5]: BadString[79,83] value="\"; }" value[80,83]
      prelude[6]: Whitespace[83,90] value="\n      "
      prelude[7]: Whitespace[130,137] value="\n      "
      prelude[8]: Delim[137,138] value="."
      prelude[9]: Ident[138,141] value="foo"
      prelude[10]: Whitespace[141,142] value=" "
      declarations: Declaration[144,170] name="content" name[144,151] value[153,165]
        value[0]: BadString[153,160] value="\"horse " value[154,160]
        value[1]: Whitespace[160,161] value="\n"
        value[2]: BadString[161,165] value="\"; }" value[162,165]
```

## parses: errors

```
warning[78,79]:newline-in-string warning[83,84]:newline-in-string warning[160,161]:newline-in-string warning[165,166]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable string-no-newline */
.foo {
  content: "horse 

  "; }

  /* stylelint-enable string-no-newline */
  .foo {
    content: "horse 
 "; }
;
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{content: "horse 
 "; }
 .foo{content:"horse 
"; }
}}
```

## prints {"mode":"copy"}: code

```

      /* stylelint-disable string-no-newline */
      .foo { content: "horse 
"; }
      /* stylelint-enable string-no-newline */
      .foo { content: "horse 
"; }
    
```
