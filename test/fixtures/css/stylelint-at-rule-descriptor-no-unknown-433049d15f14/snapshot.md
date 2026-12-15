## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,37|27,36] semicolon[37,38] whitespace[38,39] ident[39,47] colon[47,48] whitespace[48,49] ident[49,54] semicolon[54,55] whitespace[55,56] ident[56,69] colon[69,70] whitespace[70,71] number[71,72]integer semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: AtRule[0,75] name="property" name[1,9] block[16,75]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations[0]: Declaration[18,37] name="syntax" name[18,24] value[26,37]
      value: String[26,37] value="<integer>" value[27,36]
    declarations[1]: Declaration[39,54] name="inherits" name[39,47] value[49,54]
      value: Ident[49,54] value="false"
    declarations[2]: Declaration[56,72] name="initial-value" name[56,69] value[71,72]
      value: Number[71,72] value=0 integer value[71,72]
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<integer>";
  inherits: false;
  initial-value: 0;
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<integer>";inherits:false;initial-value:0}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<integer>"; inherits: false; initial-value: 0; }
```
