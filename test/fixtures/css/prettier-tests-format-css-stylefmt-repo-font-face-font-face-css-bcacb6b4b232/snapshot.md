## tokenizes: tokens

```
whitespace[0,1] at-keyword[1,11|2,11] whitespace[11,21] left-curly-bracket[21,22] ident[22,33] colon[33,34] string[34,59|35,58] semicolon[59,60] ident[60,63] colon[63,64] function[64,68|64,67] string[68,91|69,90] right-parenthesis[91,92] semicolon[92,93] ident[93,96] colon[96,97] function[97,103|97,102] string[103,106|104,105] right-parenthesis[106,107] comma[107,108] function[108,112|108,111] string[112,136|113,135] right-parenthesis[136,137] whitespace[137,138] function[138,145|138,144] string[145,151|146,150] right-parenthesis[151,152] comma[152,153] function[153,157|153,156] string[157,180|158,179] right-parenthesis[180,181] whitespace[181,182] function[182,189|182,188] string[189,199|190,198] right-parenthesis[199,200] comma[200,201] function[201,205|201,204] string[205,244|206,243] right-parenthesis[244,245] whitespace[245,246] function[246,253|246,252] string[253,258|254,257] right-parenthesis[258,259] semicolon[259,260] ident[260,271] colon[271,272] ident[272,278] semicolon[278,279] ident[279,289] colon[289,290] ident[290,296] semicolon[296,297] right-curly-bracket[297,298] whitespace[298,299] end=299
```

## parses: tree

```
Stylesheet[0,299]
  rules: AtRule[1,298] name="font-face" name[2,11] block[21,298]
    prelude: Whitespace[11,21] value="          "
    declarations[0]: Declaration[22,59] name="font-family" name[22,33] value[34,59]
      value: String[34,59] value="HelveticaNeueW02-45Ligh" value[35,58]
    declarations[1]: Declaration[60,92] name="src" name[60,63] value[64,92]
      value: Function[64,92] name="url" name[64,67]
        value: String[68,91] value="/fonts/pictos-web.eot" value[69,90]
    declarations[2]: Declaration[93,259] name="src" name[93,96] value[97,259]
      value[0]: Function[97,107] name="local" name[97,102]
        value: String[103,106] value="☺" value[104,105]
      value[1]: Comma[107,108] value=","
      value[2]: Function[108,137] name="url" name[108,111]
        value: String[112,136] value="/fonts/pictos-web.woff" value[113,135]
      value[3]: Whitespace[137,138] value=" "
      value[4]: Function[138,152] name="format" name[138,144]
        value: String[145,151] value="woff" value[146,150]
      value[5]: Comma[152,153] value=","
      value[6]: Function[153,181] name="url" name[153,156]
        value: String[157,180] value="/fonts/pictos-web.ttf" value[158,179]
      value[7]: Whitespace[181,182] value=" "
      value[8]: Function[182,200] name="format" name[182,188]
        value: String[189,199] value="truetype" value[190,198]
      value[9]: Comma[200,201] value=","
      value[10]: Function[201,245] name="url" name[201,204]
        value: String[205,244] value="/fonts/pictos-web.svg#webfontIyfZbseF" value[206,243]
      value[11]: Whitespace[245,246] value=" "
      value[12]: Function[246,259] name="format" name[246,252]
        value: String[253,258] value="svg" value[254,257]
    declarations[3]: Declaration[260,278] name="font-weight" name[260,271] value[272,278]
      value: Ident[272,278] value="normal"
    declarations[4]: Declaration[279,296] name="font-style" name[279,289] value[290,296]
      value: Ident[290,296] value="normal"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "HelveticaNeueW02-45Ligh";
  src: url("/fonts/pictos-web.eot");
  src:
    local("☺"),
    url("/fonts/pictos-web.woff") format("woff"),
    url("/fonts/pictos-web.ttf") format("truetype"),
    url("/fonts/pictos-web.svg#webfontIyfZbseF") format("svg");
  font-weight: normal;
  font-style: normal;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:HelveticaNeueW02-45Ligh;src:url(/fonts/pictos-web.eot);src:local("☺"),url(/fonts/pictos-web.woff)format("woff"),url(/fonts/pictos-web.ttf)format("truetype"),url(/fonts/pictos-web.svg#webfontIyfZbseF)format("svg");font-weight:400;font-style:normal}
```

## prints {"mode":"copy"}: code

```
 @font-face          {font-family:'HelveticaNeueW02-45Ligh';src:url("/fonts/pictos-web.eot");src:local("☺"),url("/fonts/pictos-web.woff") format("woff"),url("/fonts/pictos-web.ttf") format("truetype"),url("/fonts/pictos-web.svg#webfontIyfZbseF") format("svg");font-weight:normal;font-style:normal;}

```
