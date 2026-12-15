## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,35|21,34] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="property" name[1,9] block[10,38]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,35] name="syntax" name[12,18] value[20,35]
      value: String[20,35] value="foo | <color>" value[21,34]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "foo | <color>";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"foo | <color>"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "foo | <color>"; }
```
