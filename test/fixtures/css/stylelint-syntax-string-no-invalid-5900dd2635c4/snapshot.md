## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,45|21,44] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="property" name[1,9] block[10,48]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,45] name="syntax" name[12,18] value[20,45]
      value: String[20,45] value="<length> | <percentage>" value[21,44]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "<length> | <percentage>";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"<length> | <percentage>"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "<length> | <percentage>"; }
```
