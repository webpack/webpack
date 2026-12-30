## tokenizes: tokens

```
comment[0,75|2,73|0,2]/* whitespace[75,76] delim[76,77] ident[77,98] whitespace[98,99] left-curly-bracket[99,100] whitespace[100,101] ident[101,115] colon[115,116] whitespace[116,117] ident[117,128] whitespace[128,129] right-curly-bracket[129,130] whitespace[130,131] delim[131,132] ident[132,147] whitespace[147,148] left-curly-bracket[148,149] whitespace[149,150] ident[150,164] colon[164,165] whitespace[165,166] ident[166,179] whitespace[179,180] right-curly-bracket[180,181] whitespace[181,182] delim[182,183] ident[183,204] whitespace[204,205] left-curly-bracket[205,206] whitespace[206,207] ident[207,227] colon[227,228] whitespace[228,229] ident[229,236] whitespace[236,237] right-curly-bracket[237,238] whitespace[238,239] delim[239,240] ident[240,250] whitespace[250,251] left-curly-bracket[251,252] whitespace[252,253] ident[253,267] colon[267,268] whitespace[268,269] ident[269,272] semicolon[272,273] whitespace[273,274] ident[274,286] colon[286,287] whitespace[287,288] ident[288,291] whitespace[291,292] right-curly-bracket[292,293] whitespace[293,294] delim[294,295] ident[295,310] whitespace[310,311] left-curly-bracket[311,312] whitespace[312,313] ident[313,322] colon[322,323] whitespace[323,324] ident[324,328] semicolon[328,329] whitespace[329,330] ident[330,345] colon[345,346] whitespace[346,347] ident[347,351] whitespace[351,352] right-curly-bracket[352,353] whitespace[353,354] delim[354,355] ident[355,370] whitespace[370,371] left-curly-bracket[371,372] whitespace[372,373] ident[373,383] colon[383,384] whitespace[384,385] ident[385,396] whitespace[396,397] right-curly-bracket[397,398] whitespace[398,399] delim[399,400] ident[400,416] whitespace[416,417] left-curly-bracket[417,418] whitespace[418,419] ident[419,429] colon[429,430] whitespace[430,431] function[431,437|431,436] ident[437,447] whitespace[447,448] number[448,449]integer whitespace[449,450] number[450,451]integer whitespace[451,452] number[452,453]integer right-parenthesis[453,454] whitespace[454,455] right-curly-bracket[455,456] whitespace[456,457] delim[457,458] ident[458,475] whitespace[475,476] left-curly-bracket[476,477] whitespace[477,478] ident[478,488] colon[488,489] whitespace[489,490] function[490,501|490,500] ident[501,504] comma[504,505] whitespace[505,506] ident[506,510] right-parenthesis[510,511] whitespace[511,512] right-curly-bracket[512,513] whitespace[513,514] delim[514,515] ident[515,531] whitespace[531,532] left-curly-bracket[532,533] whitespace[533,534] ident[534,548] colon[548,549] whitespace[549,550] function[550,563|550,562] number[563,564]integer comma[564,565] whitespace[565,566] number[566,567]integer comma[567,568] whitespace[568,569] number[569,570]integer comma[570,571] whitespace[571,572] number[572,573]integer right-parenthesis[573,574] whitespace[574,575] right-curly-bracket[575,576] whitespace[576,577] delim[577,578] ident[578,594] whitespace[594,595] left-curly-bracket[595,596] whitespace[596,597] ident[597,602] colon[602,603] whitespace[603,604] function[604,615|604,614] dimension[615,618|615,616|616,618]integer comma[618,619] whitespace[619,620] dimension[620,623|620,621|621,623]integer right-parenthesis[623,624] whitespace[624,625] right-curly-bracket[625,626] whitespace[626,627] end=627
```

## parses: tree

```
Stylesheet[75,627]
  rules[0]: QualifiedRule[76,130] block[99,130]
    prelude[0]: Delim[76,77] value="."
    prelude[1]: Ident[77,98] value="container-transparent"
    prelude[2]: Whitespace[98,99] value=" "
    declarations: Declaration[101,129] name="container-name" name[101,115] value[117,128]
      value: Ident[117,128] value="transparent"
  rules[1]: QualifiedRule[131,181] block[148,181]
    prelude[0]: Delim[131,132] value="."
    prelude[1]: Ident[132,147] value="container-color"
    prelude[2]: Whitespace[147,148] value=" "
    declarations: Declaration[150,180] name="container-name" name[150,164] value[166,179]
      value: Ident[166,179] value="rebeccapurple"
  rules[2]: QualifiedRule[182,238] block[205,238]
    prelude[0]: Delim[182,183] value="."
    prelude[1]: Ident[183,204] value="view-transition-color"
    prelude[2]: Whitespace[204,205] value=" "
    declarations: Declaration[207,237] name="view-transition-name" name[207,227] value[229,236]
      value: Ident[229,236] value="fuchsia"
  rules[3]: QualifiedRule[239,293] block[251,293]
    prelude[0]: Delim[239,240] value="."
    prelude[1]: Ident[240,250] value="grid-names"
    prelude[2]: Whitespace[250,251] value=" "
    declarations[0]: Declaration[253,272] name="grid-row-start" name[253,267] value[269,272]
      value: Ident[269,272] value="Foo"
    declarations[1]: Declaration[274,292] name="grid-row-end" name[274,286] value[288,291]
      value: Ident[288,291] value="Bar"
  rules[4]: QualifiedRule[294,353] block[311,353]
    prelude[0]: Delim[294,295] value="."
    prelude[1]: Ident[295,310] value="grid-area-names"
    prelude[2]: Whitespace[310,311] value=" "
    declarations[0]: Declaration[313,328] name="grid-area" name[313,322] value[324,328]
      value: Ident[324,328] value="Main"
    declarations[1]: Declaration[330,352] name="grid-column-end" name[330,345] value[347,351]
      value: Ident[347,351] value="Side"
  rules[5]: QualifiedRule[354,398] block[371,398]
    prelude[0]: Delim[354,355] value="."
    prelude[1]: Ident[355,370] value="list-style-name"
    prelude[2]: Whitespace[370,371] value=" "
    declarations: Declaration[373,397] name="list-style" name[373,383] value[385,396]
      value: Ident[385,396] value="transparent"
  rules[6]: QualifiedRule[399,456] block[417,456]
    prelude[0]: Delim[399,400] value="."
    prelude[1]: Ident[400,416] value="list-style-color"
    prelude[2]: Whitespace[416,417] value=" "
    declarations: Declaration[419,455] name="list-style" name[419,429] value[431,454]
      value: Function[431,454] name="color" name[431,436]
        value[0]: Ident[437,447] value="display-p3"
        value[1]: Whitespace[447,448] value=" "
        value[2]: Number[448,449] value=1 integer value[448,449]
        value[3]: Whitespace[449,450] value=" "
        value[4]: Number[450,451] value=0 integer value[450,451]
        value[5]: Whitespace[451,452] value=" "
        value[6]: Number[452,453] value=0 integer value[452,453]
  rules[7]: QualifiedRule[457,513] block[476,513]
    prelude[0]: Delim[457,458] value="."
    prelude[1]: Ident[458,475] value="list-style-scheme"
    prelude[2]: Whitespace[475,476] value=" "
    declarations: Declaration[478,512] name="list-style" name[478,488] value[490,511]
      value: Function[490,511] name="light-dark" name[490,500]
        value[0]: Ident[501,504] value="red"
        value[1]: Comma[504,505] value=","
        value[2]: Whitespace[505,506] value=" "
        value[3]: Ident[506,510] value="blue"
  rules[8]: QualifiedRule[514,576] block[532,576]
    prelude[0]: Delim[514,515] value="."
    prelude[1]: Ident[515,531] value="easing-elsewhere"
    prelude[2]: Whitespace[531,532] value=" "
    declarations: Declaration[534,575] name="container-name" name[534,548] value[550,574]
      value: Function[550,574] name="cubic-bezier" name[550,562]
        value[0]: Number[563,564] value=0 integer value[563,564]
        value[1]: Comma[564,565] value=","
        value[2]: Whitespace[565,566] value=" "
        value[3]: Number[566,567] value=0 integer value[566,567]
        value[4]: Comma[567,568] value=","
        value[5]: Whitespace[568,569] value=" "
        value[6]: Number[569,570] value=1 integer value[569,570]
        value[7]: Comma[570,571] value=","
        value[8]: Whitespace[571,572] value=" "
        value[9]: Number[572,573] value=1 integer value[572,573]
  rules[9]: QualifiedRule[577,626] block[595,626]
    prelude[0]: Delim[577,578] value="."
    prelude[1]: Ident[578,594] value="scheme-elsewhere"
    prelude[2]: Whitespace[594,595] value=" "
    declarations: Declaration[597,625] name="width" name[597,602] value[604,624]
      value: Function[604,624] name="light-dark" name[604,614]
        value[0]: Dimension[615,618] name="px" value=1 integer name[616,618] value[615,616]
        value[1]: Comma[618,619] value=","
        value[2]: Whitespace[619,620] value=" "
        value[3]: Dimension[620,623] name="px" value=2 integer name[621,623] value[620,621]
```

## prints {"mode":"beautify"}: code

```
/* A name spelled like a color, an easing or a gradient is still a name. */
.container-transparent {
  container-name: transparent;
}
.container-color {
  container-name: rebeccapurple;
}
.view-transition-color {
  view-transition-name: fuchsia;
}
.grid-names {
  grid-row-start: Foo;
  grid-row-end: Bar;
}
.grid-area-names {
  grid-area: Main;
  grid-column-end: Side;
}
.list-style-name {
  list-style: transparent;
}
.list-style-color {
  list-style: color(display-p3 1 0 0);
}
.list-style-scheme {
  list-style: light-dark(red, blue);
}
.easing-elsewhere {
  container-name: cubic-bezier(0, 0, 1, 1);
}
.scheme-elsewhere {
  width: light-dark(1px, 2px);
}

```

## prints {"mode":"minify"}: code

```
.container-transparent{container-name:transparent}.container-color{container-name:rebeccapurple}.view-transition-color{view-transition-name:fuchsia}.grid-names{grid-row:Foo/Bar}.grid-area-names{grid-area:Main/Main/Main/Side}.list-style-name{list-style:transparent}.list-style-color{list-style:color(display-p3 1 0 0)}.list-style-scheme{list-style:light-dark(red,blue)}.easing-elsewhere{container-name:cubic-bezier(0,0,1,1)}.scheme-elsewhere{width:light-dark(1px,2px)}
```

## prints {"mode":"minify","dropOverriddenDeclarations":true}: code

```
.container-transparent{container-name:transparent}.container-color{container-name:rebeccapurple}.view-transition-color{view-transition-name:fuchsia}.grid-names{grid-row:Foo/Bar}.grid-area-names{grid-area:Main/Main/Main/Side}.list-style-name{list-style:transparent}.list-style-color{list-style:color(display-p3 1 0 0)}.list-style-scheme{list-style:light-dark(red,blue)}.easing-elsewhere{container-name:cubic-bezier(0,0,1,1)}.scheme-elsewhere{width:light-dark(1px,2px)}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
.container-transparent{container-name:transparent}.container-color{container-name:rebeccapurple}.view-transition-color{view-transition-name:fuchsia}.grid-names{grid-row:Foo/Bar}.grid-area-names{grid-area:Main/Main/Main/Side}.list-style-name{list-style:transparent}.list-style-color{list-style:color(display-p3 1 0 0)}.list-style-scheme{list-style:light-dark(red,blue)}.easing-elsewhere{container-name:cubic-bezier(0,0,1,1)}.scheme-elsewhere{width:light-dark(1px,2px)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
.container-transparent{container-name:transparent}.container-color{container-name:rebeccapurple}.view-transition-color{view-transition-name:fuchsia}.grid-names{grid-row:Foo/Bar}.grid-area-names{grid-area:Main/Main/Main/Side}.list-style-name{list-style:transparent}.list-style-color{list-style:color(display-p3 1 0 0)}.list-style-scheme{list-style:light-dark(red,blue)}.easing-elsewhere{container-name:cubic-bezier(0,0,1,1)}.scheme-elsewhere{width:light-dark(1px,2px)}
```

## prints {"mode":"copy"}: code

```
/* A name spelled like a color, an easing or a gradient is still a name. */
.container-transparent { container-name: transparent }
.container-color { container-name: rebeccapurple }
.view-transition-color { view-transition-name: fuchsia }
.grid-names { grid-row-start: Foo; grid-row-end: Bar }
.grid-area-names { grid-area: Main; grid-column-end: Side }
.list-style-name { list-style: transparent }
.list-style-color { list-style: color(display-p3 1 0 0) }
.list-style-scheme { list-style: light-dark(red, blue) }
.easing-elsewhere { container-name: cubic-bezier(0, 0, 1, 1) }
.scheme-elsewhere { width: light-dark(1px, 2px) }

```
