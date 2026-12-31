## tokenizes: tokens

```
delim[0,1] ident[1,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,16] colon[16,17] whitespace[17,18] function[18,29|18,28] ident[29,35] comma[35,36] whitespace[36,37] ident[37,41] right-parenthesis[41,42] whitespace[42,43] right-curly-bracket[43,44] whitespace[44,45] delim[45,46] ident[46,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,53] ident[53,58] colon[58,59] whitespace[59,60] function[60,71|60,70] hash[71,78|72,78]# comma[78,79] whitespace[79,80] ident[80,84] right-parenthesis[84,85] whitespace[85,86] right-curly-bracket[86,87] whitespace[87,88] delim[88,89] ident[89,94] whitespace[94,95] left-curly-bracket[95,96] whitespace[96,97] ident[97,113] colon[113,114] whitespace[114,115] function[115,126|115,125] ident[126,132] comma[132,133] whitespace[133,134] url[134,144|138,143] right-parenthesis[144,145] whitespace[145,146] right-curly-bracket[146,147] whitespace[147,148] delim[148,149] ident[149,156] whitespace[156,157] left-curly-bracket[157,158] whitespace[158,159] ident[159,164] colon[164,165] whitespace[165,166] function[166,177|166,176] ident[177,182] comma[182,183] whitespace[183,184] ident[184,188] right-parenthesis[188,189] whitespace[189,190] right-curly-bracket[190,191] whitespace[191,192] delim[192,193] ident[193,201] whitespace[201,202] left-curly-bracket[202,203] whitespace[203,204] ident[204,209] colon[209,210] whitespace[210,211] function[211,222|211,221] ident[222,225] comma[225,226] whitespace[226,227] ident[227,231] right-parenthesis[231,232] whitespace[232,233] right-curly-bracket[233,234] whitespace[234,235] end=235
```

## parses: tree

```
Stylesheet[0,235]
  rules[0]: QualifiedRule[0,44] block[9,44]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="keyword"
    prelude[2]: Whitespace[8,9] value=" "
    declarations: Declaration[11,43] name="color" name[11,16] value[18,42]
      value: Function[18,42] name="light-dark" name[18,28]
        value[0]: Ident[29,35] value="red"
        value[1]: Comma[35,36] value=","
        value[2]: Whitespace[36,37] value=" "
        value[3]: Ident[37,41] value="blue"
  rules[1]: QualifiedRule[45,87] block[51,87]
    prelude[0]: Delim[45,46] value="."
    prelude[1]: Ident[46,50] value="hash"
    prelude[2]: Whitespace[50,51] value=" "
    declarations: Declaration[53,86] name="color" name[53,58] value[60,85]
      value: Function[60,85] name="light-dark" name[60,70]
        value[0]: Hash[71,78] value="fff" id name[72,78]
        value[1]: Comma[78,79] value=","
        value[2]: Whitespace[79,80] value=" "
        value[3]: Ident[80,84] value="blue"
  rules[2]: QualifiedRule[88,147] block[95,147]
    prelude[0]: Delim[88,89] value="."
    prelude[1]: Ident[89,94] value="image"
    prelude[2]: Whitespace[94,95] value=" "
    declarations: Declaration[97,146] name="background-image" name[97,113] value[115,145]
      value: Function[115,145] name="light-dark" name[115,125]
        value[0]: Ident[126,132] value="none"
        value[1]: Comma[132,133] value=","
        value[2]: Whitespace[133,134] value=" "
        value[3]: Url[134,144] value="x.png" value[138,143]
  rules[3]: QualifiedRule[148,191] block[157,191]
    prelude[0]: Delim[148,149] value="."
    prelude[1]: Ident[149,156] value="no-hash"
    prelude[2]: Whitespace[156,157] value=" "
    declarations: Declaration[159,190] name="color" name[159,164] value[166,189]
      value: Function[166,189] name="light-dark" name[166,176]
        value[0]: Ident[177,182] value="#fff"
        value[1]: Comma[182,183] value=","
        value[2]: Whitespace[183,184] value=" "
        value[3]: Ident[184,188] value="blue"
  rules[4]: QualifiedRule[192,234] block[202,234]
    prelude[0]: Delim[192,193] value="."
    prelude[1]: Ident[193,201] value="no-color"
    prelude[2]: Whitespace[201,202] value=" "
    declarations: Declaration[204,233] name="color" name[204,209] value[211,232]
      value: Function[211,232] name="light-dark" name[211,221]
        value[0]: Ident[222,225] value="a"
        value[1]: Comma[225,226] value=","
        value[2]: Whitespace[226,227] value=" "
        value[3]: Ident[227,231] value="blue"
```

## prints {"mode":"beautify"}: code

```
.keyword {
  color: light-dark(r\65 d, blue);
}
.hash {
  color: light-dark(#\66 ff, blue);
}
.image {
  background-image: light-dark(n\6fne, url(x.png));
}
.no-hash {
  color: light-dark(\#fff, blue);
}
.no-color {
  color: light-dark(\61, blue);
}

```

## prints {"mode":"minify"}: code

```
.keyword{color:light-dark(red,blue)}.hash{color:light-dark(#\66 ff,blue)}.image{background-image:light-dark(none,url(x.png))}.no-hash{color:light-dark(\#fff,blue)}.no-color{color:light-dark(a,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"transforms":{"rewriteEscapes":false}}: code

```
.keyword{color:var(--webpack-light,r\65 d)var(--webpack-dark,blue)}.hash{color:var(--webpack-light,#\66 ff)var(--webpack-dark,blue)}.image{background-image:var(--webpack-light,n\6fne)var(--webpack-dark,url(x.png))}.no-hash{color:light-dark(\#fff,blue)}.no-color{color:light-dark(\61,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.keyword{color:var(--webpack-light,red)var(--webpack-dark,blue)}.hash{color:var(--webpack-light,#\66 ff)var(--webpack-dark,blue)}.image{background-image:var(--webpack-light,none)var(--webpack-dark,url(x.png))}.no-hash{color:light-dark(\#fff,blue)}.no-color{color:light-dark(a,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
.keyword { color: light-dark(r\65 d, blue) }
.hash { color: light-dark(#\66 ff, blue) }
.image { background-image: light-dark(n\6fne, url(x.png)) }
.no-hash { color: light-dark(\#fff, blue) }
.no-color { color: light-dark(\61, blue) }

```
