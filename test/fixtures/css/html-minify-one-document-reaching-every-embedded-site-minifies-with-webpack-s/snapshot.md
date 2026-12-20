## tokenizes: tokens

```
whitespace[0,3] comment[3,18|5,16|3,5]/* whitespace[18,21] delim[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] whitespace[31,32] colon[32,33] whitespace[33,34] hash[34,41|35,41]# whitespace[41,42] semicolon[42,43] whitespace[43,44] ident[44,50] whitespace[50,51] colon[51,52] whitespace[52,53] dimension[53,57|53,55|55,57]integer whitespace[57,58] dimension[58,62|58,60|60,62]integer whitespace[62,63] dimension[63,67|63,65|65,67]integer whitespace[67,68] dimension[68,72|68,70|70,72]integer whitespace[72,73] right-curly-bracket[73,74] whitespace[74,77] delim[77,78] ident[78,81] whitespace[81,82] left-curly-bracket[82,83] whitespace[83,84] ident[84,94] whitespace[94,95] colon[95,96] whitespace[96,97] function[97,101|97,100] string[101,159|102,158] right-parenthesis[159,160] whitespace[160,161] right-curly-bracket[161,162] whitespace[162,165] delim[165,166] ident[166,169] whitespace[169,170] left-curly-bracket[170,171] whitespace[171,172] ident[172,182] whitespace[182,183] colon[183,184] whitespace[184,185] function[185,189|185,188] string[189,229|190,228] right-parenthesis[229,230] whitespace[230,231] right-curly-bracket[231,232] whitespace[232,235] delim[235,236] ident[236,240] whitespace[240,241] left-curly-bracket[241,242] whitespace[242,243] ident[243,253] whitespace[253,254] colon[254,255] whitespace[255,256] function[256,260|256,259] string[260,313|261,312] right-parenthesis[313,314] whitespace[314,315] right-curly-bracket[315,316] whitespace[316,319] delim[319,320] ident[320,324] whitespace[324,325] left-curly-bracket[325,326] whitespace[326,327] ident[327,337] whitespace[337,338] colon[338,339] whitespace[339,340] function[340,344|340,343] string[344,380|345,379] right-parenthesis[380,381] whitespace[381,382] right-curly-bracket[382,383] whitespace[383,386] delim[386,387] ident[387,389] whitespace[389,390] left-curly-bracket[390,391] whitespace[391,392] ident[392,402] whitespace[402,403] colon[403,404] whitespace[404,405] function[405,409|405,408] string[409,446|410,445] right-parenthesis[446,447] whitespace[447,448] right-curly-bracket[448,449] whitespace[449,452] delim[452,453] ident[453,456] whitespace[456,457] left-curly-bracket[457,458] whitespace[458,459] ident[459,469] whitespace[469,470] colon[470,471] whitespace[471,472] function[472,476|472,475] string[476,539|477,538] right-parenthesis[539,540] whitespace[540,541] right-curly-bracket[541,542] whitespace[542,545] delim[545,546] ident[546,549] whitespace[549,550] left-curly-bracket[550,551] whitespace[551,552] ident[552,562] whitespace[562,563] colon[563,564] whitespace[564,565] function[565,569|565,568] string[569,597|570,596] right-parenthesis[597,598] whitespace[598,599] right-curly-bracket[599,600] whitespace[600,601] end=601
```

## parses: tree

```
Stylesheet[0,601]
  rules[0]: QualifiedRule[21,74] block[24,74]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="a"
    prelude[2]: Whitespace[23,24] value=" "
    declarations[0]: Declaration[26,42] name="color" name[26,31] value[34,41]
      value: Hash[34,41] value="ff0000" id name[35,41]
    declarations[1]: Declaration[44,73] name="margin" name[44,50] value[53,72]
      value[0]: Dimension[53,57] name="px" value=10 integer name[55,57] value[53,55]
      value[1]: Whitespace[57,58] value=" "
      value[2]: Dimension[58,62] name="px" value=10 integer name[60,62] value[58,60]
      value[3]: Whitespace[62,63] value=" "
      value[4]: Dimension[63,67] name="px" value=10 integer name[65,67] value[63,65]
      value[5]: Whitespace[67,68] value=" "
      value[6]: Dimension[68,72] name="px" value=10 integer name[70,72] value[68,70]
  rules[1]: QualifiedRule[77,162] block[82,162]
    prelude[0]: Delim[77,78] value="."
    prelude[1]: Ident[78,81] value="svg"
    prelude[2]: Whitespace[81,82] value=" "
    declarations: Declaration[84,161] name="background" name[84,94] value[97,160]
      value: Function[97,160] name="url" name[97,100]
        value: String[101,159] value="data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>" value[102,158]
  rules[2]: QualifiedRule[165,232] block[170,232]
    prelude[0]: Delim[165,166] value="."
    prelude[1]: Ident[166,169] value="css"
    prelude[2]: Whitespace[169,170] value=" "
    declarations: Declaration[172,231] name="background" name[172,182] value[185,230]
      value: Function[185,230] name="url" name[185,188]
        value: String[189,229] value="data:text/css,.i {  color : #ff0000  }" value[190,228]
  rules[3]: QualifiedRule[235,316] block[241,316]
    prelude[0]: Delim[235,236] value="."
    prelude[1]: Ident[236,240] value="html"
    prelude[2]: Whitespace[240,241] value=" "
    declarations: Declaration[243,315] name="background" name[243,253] value[256,314]
      value: Function[256,314] name="url" name[256,259]
        value: String[260,313] value="data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>" value[261,312]
  rules[4]: QualifiedRule[319,383] block[325,383]
    prelude[0]: Delim[319,320] value="."
    prelude[1]: Ident[320,324] value="json"
    prelude[2]: Whitespace[324,325] value=" "
    declarations: Declaration[327,382] name="background" name[327,337] value[340,381]
      value: Function[340,381] name="url" name[340,343]
        value: String[344,380] value="data:application/json,{ \"a\" :  1 }" value[345,379]
  rules[5]: QualifiedRule[386,449] block[390,449]
    prelude[0]: Delim[386,387] value="."
    prelude[1]: Ident[387,389] value="js"
    prelude[2]: Whitespace[389,390] value=" "
    declarations: Declaration[392,448] name="background" name[392,402] value[405,447]
      value: Function[405,447] name="url" name[405,408]
        value: String[409,446] value="data:text/javascript,var  a  =  1 ;" value[410,445]
  rules[6]: QualifiedRule[452,542] block[457,542]
    prelude[0]: Delim[452,453] value="."
    prelude[1]: Ident[453,456] value="b64"
    prelude[2]: Whitespace[456,457] value=" "
    declarations: Declaration[459,541] name="background" name[459,469] value[472,540]
      value: Function[472,540] name="url" name[472,475]
        value: String[476,539] value="data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ==" value[477,538]
  rules[7]: QualifiedRule[545,600] block[550,600]
    prelude[0]: Delim[545,546] value="."
    prelude[1]: Ident[546,549] value="png"
    prelude[2]: Whitespace[549,550] value=" "
    declarations: Declaration[552,599] name="background" name[552,562] value[565,598]
      value: Function[565,598] name="url" name[565,568]
        value: String[569,597] value="data:image/png;base64,AAAA" value[570,596]
```

## prints {"mode":"beautify"}: code

```
/* a comment */
.a {
  color: #ff0000;
  margin: 10px 10px 10px 10px;
}
.svg {
  background: url("data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>");
}
.css {
  background: url("data:text/css,.i {  color : #ff0000  }");
}
.html {
  background: url("data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>");
}
.json {
  background: url('data:application/json,{ "a" :  1 }');
}
.js {
  background: url("data:text/javascript,var  a  =  1 ;");
}
.b64 {
  background: url(
    "data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ=="
  );
}
.png {
  background: url("data:image/png;base64,AAAA");
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;margin:10px}.svg{background:url("data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>")}.css{background:url("data:text/css,.i {  color : #ff0000  }")}.html{background:url("data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>")}.json{background:url('data:application/json,{ "a" :  1 }')}.js{background:url("data:text/javascript,var  a  =  1 ;")}.b64{background:url(data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ==)}.png{background:url(data:image/png;base64,AAAA)}
```

## prints {"mode":"copy"}: code

```

  /* a comment */
  .a { color : #ff0000 ; margin : 10px 10px 10px 10px }
  .svg { background : url("data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>") }
  .css { background : url("data:text/css,.i {  color : #ff0000  }") }
  .html { background : url("data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>") }
  .json { background : url('data:application/json,{ "a" :  1 }') }
  .js { background : url("data:text/javascript,var  a  =  1 ;") }
  .b64 { background : url("data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ==") }
  .png { background : url("data:image/png;base64,AAAA") }

```
