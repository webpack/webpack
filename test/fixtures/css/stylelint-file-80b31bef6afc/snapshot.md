## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,20] ident[20,26] colon[26,27] whitespace[27,28] string[28,38|29,37] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,41] name="property" name[1,9] block[16,41]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[20,38] name="syntax" name[20,26] value[28,38]
      value: String[28,38] value="<number>" value[29,37]
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<number>";
}
```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<number>"}
```

## prints {"mode":"copy"}: code

```
@property --foo {
  syntax: "<number>";
}

```
