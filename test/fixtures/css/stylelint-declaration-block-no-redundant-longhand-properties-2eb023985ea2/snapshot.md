## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] ident[27,31] semicolon[31,32] whitespace[32,33] ident[33,51] colon[51,52] whitespace[52,53] function[53,60|53,59] number[60,61]integer comma[61,62] whitespace[62,63] dimension[63,66|63,64|64,66]integer right-parenthesis[66,67] semicolon[67,68] whitespace[68,69] ident[69,88] colon[88,89] whitespace[89,90] string[90,109|91,108] semicolon[109,110] whitespace[110,111] right-curly-bracket[111,112] end=112
```

## parses: tree

```
Stylesheet[0,112]
  rules: QualifiedRule[0,112] block[2,112]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,31] name="grid-template-columns" name[4,25] value[27,31]
      value: Ident[27,31] value="auto"
    declarations[1]: Declaration[33,67] name="grid-template-rows" name[33,51] value[53,67]
      value: Function[53,67] name="repeat" name[53,59]
        value[0]: Number[60,61] value=3 integer value[60,61]
        value[1]: Comma[61,62] value=","
        value[2]: Whitespace[62,63] value=" "
        value[3]: Dimension[63,66] name="fr" value=1 integer name[64,66] value[63,64]
    declarations[2]: Declaration[69,109] name="grid-template-areas" name[69,88] value[90,109]
      value: String[90,109] value="left center right" value[91,108]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-columns: auto;
  grid-template-rows: repeat(3, 1fr);
  grid-template-areas: "left center right";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-columns:auto;grid-template-rows:repeat(3,1fr);grid-template-areas:"left center right"}
```

## prints {"mode":"copy"}: code

```
a { grid-template-columns: auto; grid-template-rows: repeat(3, 1fr); grid-template-areas: "left center right"; }
```
