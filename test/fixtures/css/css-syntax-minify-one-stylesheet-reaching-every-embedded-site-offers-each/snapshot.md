## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,60|13,59] right-parenthesis[60,61] whitespace[61,62] semicolon[62,63] whitespace[63,65] delim[65,66] ident[66,69] whitespace[69,71] left-curly-bracket[71,72] whitespace[72,73] ident[73,83] whitespace[83,84] colon[84,85] whitespace[85,86] function[86,90|86,89] string[90,170|91,169] right-parenthesis[170,171] whitespace[171,172] semicolon[172,173] whitespace[173,174] right-curly-bracket[174,175] whitespace[175,176] delim[176,177] ident[177,181] whitespace[181,182] left-curly-bracket[182,183] whitespace[183,184] ident[184,194] whitespace[194,195] colon[195,196] whitespace[196,197] function[197,201|197,200] string[201,242|202,241] right-parenthesis[242,243] whitespace[243,244] semicolon[244,245] whitespace[245,246] right-curly-bracket[246,247] whitespace[247,248] delim[248,249] ident[249,253] whitespace[253,254] left-curly-bracket[254,255] whitespace[255,256] ident[256,266] whitespace[266,267] colon[267,268] whitespace[268,269] function[269,273|269,272] string[273,327|274,326] right-parenthesis[327,328] whitespace[328,329] semicolon[329,330] whitespace[330,331] right-curly-bracket[331,332] whitespace[332,333] delim[333,334] ident[334,344] whitespace[344,345] left-curly-bracket[345,346] whitespace[346,347] ident[347,357] whitespace[357,358] colon[358,359] whitespace[359,360] function[360,364|360,363] string[364,405|365,404] right-parenthesis[405,406] whitespace[406,407] semicolon[407,408] whitespace[408,409] right-curly-bracket[409,410] whitespace[410,412] delim[412,413] ident[413,423] whitespace[423,425] left-curly-bracket[425,426] whitespace[426,427] ident[427,437] whitespace[437,438] colon[438,439] whitespace[439,440] url[440,551|444,550] whitespace[551,552] semicolon[552,553] whitespace[553,554] right-curly-bracket[554,555] whitespace[555,556] delim[556,557] ident[557,567] whitespace[567,569] left-curly-bracket[569,570] whitespace[570,571] ident[571,581] whitespace[581,582] colon[582,583] whitespace[583,584] url[584,654|588,653] whitespace[654,655] semicolon[655,656] whitespace[656,657] right-curly-bracket[657,658] whitespace[658,659] delim[659,660] ident[660,671] whitespace[671,672] left-curly-bracket[672,673] whitespace[673,674] ident[674,684] whitespace[684,685] colon[685,686] whitespace[686,687] url[687,746|691,745] whitespace[746,747] semicolon[747,748] whitespace[748,749] right-curly-bracket[749,750] whitespace[750,751] delim[751,752] ident[752,763] whitespace[763,764] left-curly-bracket[764,765] whitespace[765,766] ident[766,776] whitespace[776,777] colon[777,778] whitespace[778,779] url[779,853|783,852] whitespace[853,854] semicolon[854,855] whitespace[855,856] right-curly-bracket[856,857] whitespace[857,858] delim[858,859] ident[859,876] whitespace[876,877] left-curly-bracket[877,878] whitespace[878,879] ident[879,889] whitespace[889,890] colon[890,891] whitespace[891,892] url[892,949|896,948] whitespace[949,950] semicolon[950,951] whitespace[951,952] right-curly-bracket[952,953] whitespace[953,955] delim[955,956] ident[956,959] whitespace[959,961] left-curly-bracket[961,962] whitespace[962,963] ident[963,973] whitespace[973,974] colon[974,975] whitespace[975,976] function[976,980|976,979] string[980,1016|981,1015] right-parenthesis[1016,1017] whitespace[1017,1018] semicolon[1018,1019] whitespace[1019,1020] right-curly-bracket[1020,1021] whitespace[1021,1022] delim[1022,1023] ident[1023,1027] whitespace[1027,1028] left-curly-bracket[1028,1029] whitespace[1029,1030] ident[1030,1040] whitespace[1040,1041] colon[1041,1042] whitespace[1042,1043] function[1043,1047|1043,1046] string[1047,1058|1048,1057] right-parenthesis[1058,1059] whitespace[1059,1060] semicolon[1060,1061] whitespace[1061,1062] right-curly-bracket[1062,1063] whitespace[1063,1064] end=1064
```

## parses: tree

```
Stylesheet[0,1064]
  rules[0]: AtRule[0,62] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,61] name="url" name[8,11]
      value: String[12,60] value="data:text/css,  .inner  {  color : red  ;  }  " value[13,59]
    prelude[2]: Whitespace[61,62] value=" "
  rules[1]: QualifiedRule[65,175] block[71,175]
    prelude[0]: Delim[65,66] value="."
    prelude[1]: Ident[66,69] value="svg"
    prelude[2]: Whitespace[69,71] value="  "
    declarations: Declaration[73,172] name="background" name[73,83] value[86,171]
      value: Function[86,171] name="url" name[86,89]
        value: String[90,170] value="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>   <rect/>   </svg>" value[91,169]
  rules[2]: QualifiedRule[176,247] block[182,247]
    prelude[0]: Delim[176,177] value="."
    prelude[1]: Ident[177,181] value="html"
    prelude[2]: Whitespace[181,182] value=" "
    declarations: Declaration[184,244] name="background" name[184,194] value[197,243]
      value: Function[197,243] name="url" name[197,200]
        value: String[201,242] value="data:text/html,<p>   x   </p><p>   y   " value[202,241]
  rules[3]: QualifiedRule[248,332] block[254,332]
    prelude[0]: Delim[248,249] value="."
    prelude[1]: Ident[249,253] value="json"
    prelude[2]: Whitespace[253,254] value=" "
    declarations: Declaration[256,329] name="background" name[256,266] value[269,328]
      value: Function[269,328] name="url" name[269,272]
        value: String[273,327] value="data:application/json,{ \"a\" :  1 , \"b\" : [ 1 , 2 ] }" value[274,326]
  rules[4]: QualifiedRule[333,410] block[345,410]
    prelude[0]: Delim[333,334] value="."
    prelude[1]: Ident[334,344] value="javascript"
    prelude[2]: Whitespace[344,345] value=" "
    declarations: Declaration[347,407] name="background" name[347,357] value[360,406]
      value: Function[360,406] name="url" name[360,363]
        value: String[364,405] value="data:text/javascript,var   a   =   1  ;" value[365,404]
  rules[5]: QualifiedRule[412,555] block[425,555]
    prelude[0]: Delim[412,413] value="."
    prelude[1]: Ident[413,423] value="svg-base64"
    prelude[2]: Whitespace[423,425] value="  "
    declarations: Declaration[427,552] name="background" name[427,437] value[440,551]
      value: Url[440,551] value="data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPiAgIDxyZWN0Lz4gICA8L3N2Zz4=" value[444,550]
  rules[6]: QualifiedRule[556,658] block[569,658]
    prelude[0]: Delim[556,557] value="."
    prelude[1]: Ident[557,567] value="css-base64"
    prelude[2]: Whitespace[567,569] value="  "
    declarations: Declaration[571,655] name="background" name[571,581] value[584,654]
      value: Url[584,654] value="data:text/css;base64,ICAuaW5uZXIgIHsgIGNvbG9yIDogcmVkICA7ICB9ICA=" value[588,653]
  rules[7]: QualifiedRule[659,750] block[672,750]
    prelude[0]: Delim[659,660] value="."
    prelude[1]: Ident[660,671] value="html-base64"
    prelude[2]: Whitespace[671,672] value=" "
    declarations: Declaration[674,747] name="background" name[674,684] value[687,746]
      value: Url[687,746] value="data:text/html;base64,PHA+ICAgeCAgIDwvcD48cD4gICB5ICAg" value[691,745]
  rules[8]: QualifiedRule[751,857] block[764,857]
    prelude[0]: Delim[751,752] value="."
    prelude[1]: Ident[752,763] value="json-base64"
    prelude[2]: Whitespace[763,764] value=" "
    declarations: Declaration[766,854] name="background" name[766,776] value[779,853]
      value: Url[779,853] value="data:application/json;base64,eyAiYSIgOiAgMSAsICJiIiA6IFsgMSAsIDIgXSB9" value[783,852]
  rules[9]: QualifiedRule[858,953] block[877,953]
    prelude[0]: Delim[858,859] value="."
    prelude[1]: Ident[859,876] value="javascript-base64"
    prelude[2]: Whitespace[876,877] value=" "
    declarations: Declaration[879,950] name="background" name[879,889] value[892,949]
      value: Url[892,949] value="data:text/javascript;base64,dmFyICAgYSAgID0gICAxICA7" value[896,948]
  rules[10]: QualifiedRule[955,1021] block[961,1021]
    prelude[0]: Delim[955,956] value="."
    prelude[1]: Ident[956,959] value="png"
    prelude[2]: Whitespace[959,961] value="  "
    declarations: Declaration[963,1018] name="background" name[963,973] value[976,1017]
      value: Function[976,1017] name="url" name[976,979]
        value: String[980,1016] value="data:image/png;base64,iVBORw0KGgo=" value[981,1015]
  rules[11]: QualifiedRule[1022,1063] block[1028,1063]
    prelude[0]: Delim[1022,1023] value="."
    prelude[1]: Ident[1023,1027] value="file"
    prelude[2]: Whitespace[1027,1028] value=" "
    declarations: Declaration[1030,1060] name="background" name[1030,1040] value[1043,1059]
      value: Function[1043,1059] name="url" name[1043,1046]
        value: String[1047,1058] value="./img.png" value[1048,1057]
```

## prints {"mode":"beautify"}: code

```
@import url("data:text/css,  .inner  {  color : red  ;  }  ");

.svg {
  background: url(
    "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>   <rect/>   </svg>"
  );
}
.html {
  background: url("data:text/html,<p>   x   </p><p>   y   ");
}
.json {
  background: url('data:application/json,{ "a" :  1 , "b" : [ 1 , 2 ] }');
}
.javascript {
  background: url("data:text/javascript,var   a   =   1  ;");
}

.svg-base64 {
  background: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPiAgIDxyZWN0Lz4gICA8L3N2Zz4=);
}
.css-base64 {
  background: url(data:text/css;base64,ICAuaW5uZXIgIHsgIGNvbG9yIDogcmVkICA7ICB9ICA=);
}
.html-base64 {
  background: url(data:text/html;base64,PHA+ICAgeCAgIDwvcD48cD4gICB5ICAg);
}
.json-base64 {
  background: url(data:application/json;base64,eyAiYSIgOiAgMSAsICJiIiA6IFsgMSAsIDIgXSB9);
}
.javascript-base64 {
  background: url(data:text/javascript;base64,dmFyICAgYSAgID0gICAxICA7);
}

.png {
  background: url("data:image/png;base64,iVBORw0KGgo=");
}
.file {
  background: url("./img.png");
}

```

## prints {"mode":"minify"}: code

```
@import url("data:text/css,  .inner  {  color : red  ;  }  ");.svg{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>   <rect/>   </svg>")}.html{background:url("data:text/html,<p>   x   </p><p>   y   ")}.json{background:url('data:application/json,{ "a" :  1 , "b" : [ 1 , 2 ] }')}.javascript{background:url("data:text/javascript,var   a   =   1  ;")}.svg-base64{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPiAgIDxyZWN0Lz4gICA8L3N2Zz4=)}.css-base64{background:url(data:text/css;base64,ICAuaW5uZXIgIHsgIGNvbG9yIDogcmVkICA7ICB9ICA=)}.html-base64{background:url(data:text/html;base64,PHA+ICAgeCAgIDwvcD48cD4gICB5ICAg)}.json-base64{background:url(data:application/json;base64,eyAiYSIgOiAgMSAsICJiIiA6IFsgMSAsIDIgXSB9)}.javascript-base64{background:url(data:text/javascript;base64,dmFyICAgYSAgID0gICAxICA7)}.png{background:url(data:image/png;base64,iVBORw0KGgo=)}.file{background:url(./img.png)}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css:"  .inner  {  color : red  ;  }  " svg:"<svg xmlns='http://www.w3.org/2000/svg'>   <rect/>   </svg>" html:"<p>   x   </p><p>   y   " json:"{ \"a\" :  1 , \"b\" : [ 1 , 2 ] }" javascript:"var   a   =   1  ;" svg:"<svg xmlns='http://www.w3.org/2000/svg'>   <rect/>   </svg>" css:"  .inner  {  color : red  ;  }  " html:"<p>   x   </p><p>   y   " json:"{ \"a\" :  1 , \"b\" : [ 1 , 2 ] }" javascript:"var   a   =   1  ;"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css":"/*css*/","svg":"/*svg*/","html":"/*html*/","json":"/*json*/","javascript":"/*javascript*/"}}}: code

```
@import url(data:text/css,/*css*/);.svg{background:url(data:image/svg+xml,/*svg*/)}.html{background:url(data:text/html,/*html*/)}.json{background:url(data:application/json,/*json*/)}.javascript{background:url(data:text/javascript,/*javascript*/)}.svg-base64{background:url(data:image/svg+xml;base64,LypzdmcqLw==)}.css-base64{background:url(data:text/css;base64,Lypjc3MqLw==)}.html-base64{background:url(data:text/html;base64,LypodG1sKi8=)}.json-base64{background:url(data:application/json;base64,Lypqc29uKi8=)}.javascript-base64{background:url(data:text/javascript;base64,LypqYXZhc2NyaXB0Ki8=)}.png{background:url(data:image/png;base64,iVBORw0KGgo=)}.file{background:url(./img.png)}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
@import url("data:text/css,  .inner  {  color : red  ;  }  ");.svg{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>   <rect/>   </svg>")}.html{background:url("data:text/html,<p>   x   </p><p>   y   ")}.json{background:url('data:application/json,{ "a" :  1 , "b" : [ 1 , 2 ] }')}.javascript{background:url("data:text/javascript,var   a   =   1  ;")}.svg-base64{background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPiAgIDxyZWN0Lz4gICA8L3N2Zz4=)}.css-base64{background:url(data:text/css;base64,ICAuaW5uZXIgIHsgIGNvbG9yIDogcmVkICA7ICB9ICA=)}.html-base64{background:url(data:text/html;base64,PHA+ICAgeCAgIDwvcD48cD4gICB5ICAg)}.json-base64{background:url(data:application/json;base64,eyAiYSIgOiAgMSAsICJiIiA6IFsgMSAsIDIgXSB9)}.javascript-base64{background:url(data:text/javascript;base64,dmFyICAgYSAgID0gICAxICA7)}.png{background:url(data:image/png;base64,iVBORw0KGgo=)}.file{background:url(./img.png)}
```

## prints {"mode":"copy"}: code

```
@import url("data:text/css,  .inner  {  color : red  ;  }  ") ;

.svg  { background : url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'>   <rect/>   </svg>") ; }
.html { background : url("data:text/html,<p>   x   </p><p>   y   ") ; }
.json { background : url('data:application/json,{ "a" :  1 , "b" : [ 1 , 2 ] }') ; }
.javascript { background : url("data:text/javascript,var   a   =   1  ;") ; }

.svg-base64  { background : url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPiAgIDxyZWN0Lz4gICA8L3N2Zz4=) ; }
.css-base64  { background : url(data:text/css;base64,ICAuaW5uZXIgIHsgIGNvbG9yIDogcmVkICA7ICB9ICA=) ; }
.html-base64 { background : url(data:text/html;base64,PHA+ICAgeCAgIDwvcD48cD4gICB5ICAg) ; }
.json-base64 { background : url(data:application/json;base64,eyAiYSIgOiAgMSAsICJiIiA6IFsgMSAsIDIgXSB9) ; }
.javascript-base64 { background : url(data:text/javascript;base64,dmFyICAgYSAgID0gICAxICA7) ; }

.png  { background : url("data:image/png;base64,iVBORw0KGgo=") ; }
.file { background : url("./img.png") ; }

```
