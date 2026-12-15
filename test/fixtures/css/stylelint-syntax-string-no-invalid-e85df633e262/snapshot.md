## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,56|21,55] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,59] name="property" name[1,9] block[10,59]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,56] name="syntax" name[12,18] value[20,56]
      value: String[20,56] value="<length> | <color># | <percentage>" value[21,55]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "<length> | <color># | <percentage>";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"<length> | <color># | <percentage>"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "<length> | <color># | <percentage>"; }
```
