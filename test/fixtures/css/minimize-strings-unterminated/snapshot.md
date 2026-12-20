## tokenizes: tokens

```
comment[0,280|2,278|0,2]/* whitespace[280,282] comment[282,354|284,352|282,284]/* whitespace[354,355] delim[355,356] ident[356,359] colon[359,360] ident[360,365] whitespace[365,366] left-curly-bracket[366,367] whitespace[367,368] ident[368,375] colon[375,376] whitespace[376,377] error[391,391]:eof-in-string string[377,391|378,391] end=391
```

## parses: tree

```
Stylesheet[280,391]
  rules: QualifiedRule[355,391] block[366,391]
    prelude[0]: Delim[355,356] value="."
    prelude[1]: Ident[356,359] value="t31"
    prelude[2]: Colon[359,360] value=":"
    prelude[3]: Ident[360,365] value="after"
    prelude[4]: Whitespace[365,366] value=" "
    declarations: Declaration[368,391] name="content" name[368,375] value[377,391]
      value: String[377,391] value="unterminated" value[378,391]
```

## parses: errors

```
error[391,391]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
/* A string the tokenizer closes at EOF has no matching final quote, so it keeps
   the one quote it has — rewriting the wrapper would move where the string ends.
   It gets its own chunk because an unterminated string swallows the rest of the
   stylesheet it is emitted into. */

/*! webpack: a string the tokenizer closes at EOF keeps its one quote */
.t31:after {
  content: "unterminated";
}

```

## prints {"mode":"minify"}: code

```
/*! webpack: a string the tokenizer closes at EOF keeps its one quote */.t31:after{content:"unterminated"}
```

## prints {"mode":"copy"}: code

```
/* A string the tokenizer closes at EOF has no matching final quote, so it keeps
   the one quote it has — rewriting the wrapper would move where the string ends.
   It gets its own chunk because an unterminated string swallows the rest of the
   stylesheet it is emitted into. */

/*! webpack: a string the tokenizer closes at EOF keeps its one quote */
.t31:after { content: "unterminated\
```
