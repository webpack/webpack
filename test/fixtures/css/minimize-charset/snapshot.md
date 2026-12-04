## tokenizes: tokens

```
delim[0,1] ident[1,5] colon[5,6] ident[6,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,22] colon[22,23] whitespace[23,24] string[24,32|25,31] whitespace[32,33] right-curly-bracket[33,34] whitespace[34,35] delim[35,36] ident[36,42] colon[42,43] ident[43,49] whitespace[49,50] left-curly-bracket[50,51] whitespace[51,52] ident[52,59] colon[59,60] whitespace[60,61] string[61,64|62,63] whitespace[64,65] right-curly-bracket[65,66] whitespace[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules[0]: QualifiedRule[0,34] block[13,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="icon"
    prelude[2]: Colon[5,6] value=":"
    prelude[3]: Ident[6,12] value="before"
    prelude[4]: Whitespace[12,13] value=" "
    declarations: Declaration[15,33] name="content" name[15,22] value[24,32]
      value: String[24,32] value="󰪆" value[25,31]
  rules[1]: QualifiedRule[35,66] block[50,66]
    prelude[0]: Delim[35,36] value="."
    prelude[1]: Ident[36,42] value="accent"
    prelude[2]: Colon[42,43] value=":"
    prelude[3]: Ident[43,49] value="before"
    prelude[4]: Whitespace[49,50] value=" "
    declarations: Declaration[52,65] name="content" name[52,59] value[61,64]
      value: String[61,64] value="é" value[62,63]
```

## prints {"mode":"minify"}: code

```
.icon:before{content:"\F0A86"}.accent:before{content:"é"}
```

## prints {"print":"cssMinify","environment":{"browsers":["and_chr 156","and_ff 159","and_qq 14.9","and_uc 15.5","android 156","chrome 156","chrome 155","chrome 154","chrome 153","chrome 152","chrome 151","chrome 150","chrome 109","edge 155","edge 154","edge 153","edge 152","firefox 159","firefox 158","firefox 156","firefox 155","firefox 153","ios_saf 27.0","ios_saf 26.6","ios_saf 26.5","ios_saf 18.5-18.7","kaios 3.0-3.1","kaios 2.5","op_mini all","op_mob 80","opera 135","opera 134","safari 27","safari 26.6","samsung 30","samsung 29"],"vendorPrefixes":true},"svg":false,"extractComments":false,"charset":false}: code

```
.icon:before{content:"󰪆"}.accent:before{content:"é"}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":[".icon:before { content: \"\\F0A86\" }\n.accent:before { content: \"é\" }\n"],"names":[],"mappings":"AAAA,0BACA"}
```
