## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,18] colon[18,19] whitespace[19,20] string[20,30|21,29] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="property" name[1,9] block[10,33]
    prelude: Whitespace[9,10] value=" "
    declarations: Declaration[12,30] name="syntax" name[12,18] value[20,30]
      value: String[20,30] value="<color>+" value[21,29]
```

## prints {"mode":"beautify"}: code

```
@property {
  syntax: "<color>+";
}

```

## prints {"mode":"minify"}: code

```
@property{syntax:"<color>+"}
```

## prints {"mode":"copy"}: code

```
@property { syntax: "<color>+"; }
```
