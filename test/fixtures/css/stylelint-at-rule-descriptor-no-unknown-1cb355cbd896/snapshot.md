## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,15] colon[15,16] whitespace[16,17] string[17,22|18,21] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="page" name[1,5] block[6,25]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,22] name="content" name[8,15] value[17,22]
      value: String[17,22] value="foo" value[18,21]
```

## prints {"mode":"beautify"}: code

```
@page {
  content: "foo";
}

```

## prints {"mode":"minify"}: code

```
@page{content:"foo"}
```

## prints {"mode":"copy"}: code

```
@page { content: "foo"; }
```
