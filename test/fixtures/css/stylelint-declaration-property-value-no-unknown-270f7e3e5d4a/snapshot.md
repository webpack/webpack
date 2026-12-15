## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,22] colon[22,23] whitespace[23,24] string[24,33|25,32] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="property" name[1,9] block[14,36]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="foo"
    prelude[2]: Whitespace[13,14] value=" "
    declarations: Declaration[16,33] name="syntax" name[16,22] value[24,33]
      value: String[24,33] value="<color>" value[25,32]
```

## prints {"mode":"beautify"}: code

```
@property foo {
  syntax: "<color>";
}

```

## prints {"mode":"minify"}: code

```
@property foo{syntax:"<color>"}
```

## prints {"mode":"copy"}: code

```
@property foo { syntax: "<color>"; }
```
