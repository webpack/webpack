## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,36|21,35] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="property" name[1,9] block[10,38]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,37] name="syntax" name[12,18] value[20,36]
      value: String[20,36] value="<alpha-value>+" value[21,35]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "<alpha-value>+";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"<alpha-value>+"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "<alpha-value>+" }
```
