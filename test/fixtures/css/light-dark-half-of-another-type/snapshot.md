## tokenizes: tokens

```
delim[0,1] ident[1,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,15] colon[15,16] whitespace[16,17] function[17,28|17,27] hash[28,32|29,32]# comma[32,33] whitespace[33,34] ident[34,40] right-parenthesis[40,41] whitespace[41,42] right-curly-bracket[42,43] whitespace[43,44] delim[44,45] ident[45,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,53] ident[53,69] colon[69,70] whitespace[70,71] function[71,82|71,81] ident[82,86] comma[86,87] whitespace[87,88] url[88,98|92,97] right-parenthesis[98,99] whitespace[99,100] right-curly-bracket[100,101] whitespace[101,102] delim[102,103] ident[103,109] whitespace[109,110] left-curly-bracket[110,111] whitespace[111,112] ident[112,117] colon[117,118] whitespace[118,119] function[119,130|119,129] dimension[130,133|130,131|131,133]integer comma[133,134] whitespace[134,135] ident[135,138] right-parenthesis[138,139] whitespace[139,140] right-curly-bracket[140,141] whitespace[141,142] delim[142,143] ident[143,150] whitespace[150,151] left-curly-bracket[151,152] whitespace[152,153] ident[153,158] colon[158,159] whitespace[159,160] function[160,171|160,170] ident[171,172] comma[172,173] whitespace[173,174] ident[174,175] right-parenthesis[175,176] whitespace[176,177] right-curly-bracket[177,178] whitespace[178,179] delim[179,180] ident[180,188] whitespace[188,189] left-curly-bracket[189,190] whitespace[190,191] ident[191,196] colon[196,197] whitespace[197,198] function[198,209|198,208] function[209,213|209,212] ident[213,216] right-parenthesis[216,217] comma[217,218] whitespace[218,219] ident[219,222] right-parenthesis[222,223] whitespace[223,224] right-curly-bracket[224,225] whitespace[225,226] delim[226,227] ident[227,235] whitespace[235,236] left-curly-bracket[236,237] whitespace[237,238] ident[238,254] colon[254,255] whitespace[255,256] url[256,266|260,265] semicolon[266,267] whitespace[267,268] ident[268,284] colon[284,285] whitespace[285,286] function[286,297|286,296] ident[297,301] comma[301,302] whitespace[302,303] ident[303,307] right-parenthesis[307,308] whitespace[308,309] right-curly-bracket[309,310] whitespace[310,311] delim[311,312] ident[312,320] whitespace[320,321] left-curly-bracket[321,322] whitespace[322,323] ident[323,328] colon[328,329] whitespace[329,330] function[330,341|330,340] ident[341,345] comma[345,346] whitespace[346,347] ident[347,351] right-parenthesis[351,352] whitespace[352,353] right-curly-bracket[353,354] whitespace[354,355] delim[355,356] ident[356,370] whitespace[370,371] left-curly-bracket[371,372] whitespace[372,373] ident[373,378] colon[378,379] whitespace[379,380] function[380,391|380,390] ident[391,395] comma[395,396] whitespace[396,397] function[397,401|397,400] ident[401,404] right-parenthesis[404,405] right-parenthesis[405,406] whitespace[406,407] right-curly-bracket[407,408] whitespace[408,409] end=409
```

## parses: tree

```
Stylesheet[0,409]
  rules[0]: QualifiedRule[0,43] block[8,43]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="colors"
    prelude[2]: Whitespace[7,8] value=" "
    declarations: Declaration[10,42] name="color" name[10,15] value[17,41]
      value: Function[17,41] name="light-dark" name[17,27]
        value[0]: Hash[28,32] value="fff" id name[29,32]
        value[1]: Comma[32,33] value=","
        value[2]: Whitespace[33,34] value=" "
        value[3]: Ident[34,40] value="Canvas"
  rules[1]: QualifiedRule[44,101] block[51,101]
    prelude[0]: Delim[44,45] value="."
    prelude[1]: Ident[45,50] value="image"
    prelude[2]: Whitespace[50,51] value=" "
    declarations: Declaration[53,100] name="background-image" name[53,69] value[71,99]
      value: Function[71,99] name="light-dark" name[71,81]
        value[0]: Ident[82,86] value="none"
        value[1]: Comma[86,87] value=","
        value[2]: Whitespace[87,88] value=" "
        value[3]: Url[88,98] value="x.png" value[92,97]
  rules[2]: QualifiedRule[102,141] block[110,141]
    prelude[0]: Delim[102,103] value="."
    prelude[1]: Ident[103,109] value="length"
    prelude[2]: Whitespace[109,110] value=" "
    declarations: Declaration[112,140] name="color" name[112,117] value[119,139]
      value: Function[119,139] name="light-dark" name[119,129]
        value[0]: Dimension[130,133] name="px" value=1 integer name[131,133] value[130,131]
        value[1]: Comma[133,134] value=","
        value[2]: Whitespace[134,135] value=" "
        value[3]: Ident[135,138] value="red"
  rules[3]: QualifiedRule[142,178] block[151,178]
    prelude[0]: Delim[142,143] value="."
    prelude[1]: Ident[143,150] value="keyword"
    prelude[2]: Whitespace[150,151] value=" "
    declarations: Declaration[153,177] name="color" name[153,158] value[160,176]
      value: Function[160,176] name="light-dark" name[160,170]
        value[0]: Ident[171,172] value="a"
        value[1]: Comma[172,173] value=","
        value[2]: Whitespace[173,174] value=" "
        value[3]: Ident[174,175] value="a"
  rules[4]: QualifiedRule[179,225] block[189,225]
    prelude[0]: Delim[179,180] value="."
    prelude[1]: Ident[180,188] value="variable"
    prelude[2]: Whitespace[188,189] value=" "
    declarations: Declaration[191,224] name="color" name[191,196] value[198,223]
      value: Function[198,223] name="light-dark" name[198,208]
        value[0]: Function[209,217] name="var" name[209,212]
          value: Ident[213,216] value="--x"
        value[1]: Comma[217,218] value=","
        value[2]: Whitespace[218,219] value=" "
        value[3]: Ident[219,222] value="red"
  rules[5]: QualifiedRule[226,310] block[236,310]
    prelude[0]: Delim[226,227] value="."
    prelude[1]: Ident[227,235] value="no-image"
    prelude[2]: Whitespace[235,236] value=" "
    declarations[0]: Declaration[238,266] name="background-image" name[238,254] value[256,266]
      value: Url[256,266] value="x.png" value[260,265]
    declarations[1]: Declaration[268,309] name="background-image" name[268,284] value[286,308]
      value: Function[286,308] name="light-dark" name[286,296]
        value[0]: Ident[297,301] value="none"
        value[1]: Comma[301,302] value=","
        value[2]: Whitespace[302,303] value=" "
        value[3]: Ident[303,307] value="NONE"
  rules[6]: QualifiedRule[311,354] block[321,354]
    prelude[0]: Delim[311,312] value="."
    prelude[1]: Ident[312,320] value="no-color"
    prelude[2]: Whitespace[320,321] value=" "
    declarations: Declaration[323,353] name="color" name[323,328] value[330,352]
      value: Function[330,352] name="light-dark" name[330,340]
        value[0]: Ident[341,345] value="none"
        value[1]: Comma[345,346] value=","
        value[2]: Whitespace[346,347] value=" "
        value[3]: Ident[347,351] value="none"
  rules[7]: QualifiedRule[355,408] block[371,408]
    prelude[0]: Delim[355,356] value="."
    prelude[1]: Ident[356,370] value="no-color-mixed"
    prelude[2]: Whitespace[370,371] value=" "
    declarations: Declaration[373,407] name="color" name[373,378] value[380,406]
      value: Function[380,406] name="light-dark" name[380,390]
        value[0]: Ident[391,395] value="none"
        value[1]: Comma[395,396] value=","
        value[2]: Whitespace[396,397] value=" "
        value[3]: Function[397,405] name="var" name[397,400]
          value: Ident[401,404] value="--x"
```

## prints {"mode":"beautify"}: code

```
.colors {
  color: light-dark(#fff, canvas);
}
.image {
  background-image: light-dark(none, url(x.png));
}
.length {
  color: light-dark(1px, red);
}
.keyword {
  color: light-dark(a, a);
}
.variable {
  color: light-dark(var(--x), red);
}
.no-image {
  background-image: url(x.png);
  background-image: light-dark(none, none);
}
.no-color {
  color: light-dark(none, none);
}
.no-color-mixed {
  color: light-dark(none, var(--x));
}

```

## prints {"mode":"minify"}: code

```
.colors{color:light-dark(#fff,canvas)}.image{background-image:light-dark(none,url(x.png))}.length{color:light-dark(1px,red)}.keyword{color:light-dark(a,a)}.variable{color:light-dark(var(--x),red)}.no-image{background-image:url(x.png);background-image:light-dark(none,none)}.no-color{color:light-dark(none,none)}.no-color-mixed{color:light-dark(none,var(--x))}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
.colors{color:var(--webpack-light,#fff)var(--webpack-dark,canvas)}.image{background-image:var(--webpack-light,none)var(--webpack-dark,url(x.png))}.length{color:light-dark(1px,red)}.keyword{color:light-dark(a,a)}.variable{color:light-dark(var(--x),red)}.no-image{background-image:var(--webpack-light,none)var(--webpack-dark,none)}.no-color{color:light-dark(none,none)}.no-color-mixed{color:light-dark(none,var(--x))}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
.colors { color: light-dark(#fff, Canvas) }
.image { background-image: light-dark(none, url(x.png)) }
.length { color: light-dark(1px, red) }
.keyword { color: light-dark(a, a) }
.variable { color: light-dark(var(--x), red) }
.no-image { background-image: url(x.png); background-image: light-dark(none, NONE) }
.no-color { color: light-dark(none, none) }
.no-color-mixed { color: light-dark(none, var(--x)) }

```
