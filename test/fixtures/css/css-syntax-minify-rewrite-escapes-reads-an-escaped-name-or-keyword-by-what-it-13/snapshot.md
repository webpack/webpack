## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] left-curly-bracket[13,14] ident[14,20] colon[20,21] string[21,24|22,23] semicolon[24,25] ident[25,33] colon[33,34] ident[34,39] semicolon[39,40] ident[40,56] colon[56,57] hash[57,64|58,64]# right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: AtRule[0,65] name="property" name[1,9] block[13,65]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="--x"
    declarations[0]: Declaration[14,24] name="syntax" name[14,20] value[21,24]
      value: String[21,24] value="*" value[22,23]
    declarations[1]: Declaration[25,39] name="inherits" name[25,33] value[34,39]
      value: Ident[34,39] value="false"
    declarations[2]: Declaration[40,64] name="initial-value" name[40,56] value[57,64]
      value: Hash[57,64] value="FFFFFF" id name[58,64]
```

## prints {"mode":"beautify"}: code

```
@property --x {
  syntax: "*";
  inherits: false;
  initial-v\61 lue: #FFFFFF;
}

```

## prints {"mode":"minify"}: code

```
@property --x{syntax:"*";inherits:false;initial-value:#FFFFFF}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
@property --x{syntax:"*";inherits:false;initial-value:#FFFFFF}
```

## prints {"mode":"copy"}: code

```
@property --x{syntax:"*";inherits:false;initial-v\61 lue:#FFFFFF}
```
