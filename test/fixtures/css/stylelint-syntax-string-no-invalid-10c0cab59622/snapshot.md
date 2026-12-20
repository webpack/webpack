## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,13] colon[13,14] whitespace[14,15] string[15,22|16,21] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="foo" name[1,4] block[5,25]
    prelude: Whitespace[4,5] value=" "
    declarations: Declaration[7,22] name="syntax" name[7,13] value[15,22]
      value: String[15,22] value="<bar>" value[16,21]
```

## prints {"mode":"beautify"}: code

```
@foo {
  syntax: "<bar>";
}

```

## prints {"mode":"minify"}: code

```
@foo{syntax:"<bar>"}
```

## prints {"mode":"copy"}: code

```
@foo { syntax: "<bar>"; }
```
