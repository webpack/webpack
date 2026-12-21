## tokenizes: tokens

```
name[0,1] ([1,2] [[2,3] `[3,4] template[4,10] ${[10,12] name[12,13] .[13,14] name[14,15] }[15,16] template[16,20] `[20,21] ,[21,22] `[23,24] template[24,29] ${[29,31] name[31,32] }[32,33] template[33,34] `[34,35] ,[35,36] string[37,39|38,38]="" ,[39,40] string[41,47|42,46]="End." ][47,48] .[48,49] name[49,53] ([53,54] string[54,58|55,57]="\n" )[58,59] )[59,60] ;[60,61] name[62,63] ([63,64] [[64,65] `[65,66] template[66,68] `[68,69] ,[69,70] `[71,72] template[72,80] ${[80,82] name[82,83] }[83,84] template[84,84] `[84,85] ][85,86] .[86,87] name[87,91] ([91,92] string[92,94|93,93]="" )[94,95] )[95,96] ;[96,97] name[98,99] ([99,100] [[100,101] `[101,102] template[102,105] `[105,106] ,[106,107] `[108,109] template[109,112] ${[112,114] name[114,115] }[115,116] template[116,116] `[116,117] ][117,118] .[118,119] name[119,123] ([123,124] string[124,126|125,125]="" )[126,127] )[127,128] ;[128,129] name[130,131] ([131,132] [[132,133] `[133,134] template[134,137] `[137,138] ,[138,139] `[140,141] template[141,143] ${[143,145] name[145,146] }[146,147] template[147,147] `[147,148] ][148,149] .[149,150] name[150,154] ([154,155] string[155,157|156,156]="" )[157,158] )[158,159] ;[159,160] name[161,162] ([162,163] [[163,164] `[164,165] template[165,167] ${[167,169] name[169,170] }[170,171] template[171,171] `[171,172] ,[172,173] string[174,184|175,183]="/script>" ][184,185] .[185,186] name[186,190] ([190,191] string[191,193|192,192]="" )[193,194] )[194,195] ;[195,196] name[197,198] ([198,199] [[199,200] `[200,201] template[201,202] ${[202,204] name[204,205] }[205,206] template[206,207] `[207,208] ,[208,209] string[210,220|211,219]="/script " ][220,221] .[221,222] name[222,226] ([226,227] string[227,229|228,228]="" )[229,230] )[230,231] ;[231,232] name[233,234] ([234,235] [[235,236] `[236,237] template[237,242] ${[242,244] name[244,245] }[245,246] template[246,246] `[246,247] ,[247,248] string[249,252|250,251]="b" ][252,253] .[253,254] name[254,258] ([258,259] string[259,261|260,260]="" )[261,262] )[262,263] ;[263,264] name[265,266] ([266,267] [[267,268] `[268,269] template[269,270] ${[270,272] name[272,273] }[273,274] template[274,274] `[274,275] ,[275,276] string[277,285|278,284]="<!-- b" ][285,286] .[286,287] name[287,291] ([291,292] string[292,294|293,293]="" )[294,295] )[295,296] ;[296,297] name[298,299] ([299,300] [[300,301] `[301,302] template[302,305] `[305,306] ,[306,307] ++/--[308,310] name[310,311] ,[311,312] `[313,314] template[314,314] ${[314,316] name[316,317] }[317,318] template[318,318] `[318,319] ][319,320] .[320,321] name[321,325] ([325,326] string[326,328|327,327]="" )[328,329] )[329,330] ;[330,331] name[332,333] ([333,334] [[334,335] string[335,342|336,341]="a<!--" ,[342,343] `[344,345] template[345,345] ${[345,347] name[347,348] }[348,349] template[349,349] `[349,350] ][350,351] .[351,352] name[352,356] ([356,357] string[357,359|358,358]="" )[359,360] )[360,361] ;[361,362] name[363,364] ([364,365] [[365,366] `[366,367] template[367,371] `[371,372] ,[372,373] `[374,375] template[375,377] ${[377,379] name[379,380] }[380,381] template[381,381] `[381,382] ][382,383] .[383,384] name[384,388] ([388,389] string[389,391|390,390]="" )[391,392] )[392,393] ;[393,394] name[395,396] ([396,397] [[397,398] string[398,405|399,404]="</scr" ,[405,406] `[407,408] template[408,412] ${[412,414] name[414,415] }[415,416] template[416,416] `[416,417] +/-[418,419] string[420,423|421,422]="!" ,[423,424] `[425,426] template[426,426] ${[426,428] name[428,429] }[429,430] template[430,430] `[430,431] ][431,432] .[432,433] name[433,437] ([437,438] string[438,440|439,439]="" )[440,441] )[441,442] ;[442,443] name[444,445] ([445,446] [[446,447] name[447,448] +/-[449,450] string[451,461|452,460]="</script" ,[461,462] string[463,466|464,465]="/" ][466,467] .[467,468] name[468,472] ([472,473] string[473,475|474,474]="" )[475,476] )[476,477] ;[477,478] end=479
```

## parses: tree

```
Program[0,479] sourceType="module"
  body[0]: ExpressionStatement[0,61]
    expression: CallExpression[0,60]
      callee: Identifier[0,1] name="f"
      arguments: CallExpression[2,59]
        callee: MemberExpression[2,53]
          object: ArrayExpression[2,48]
            elements[0]: TemplateLiteral[3,21]
              quasis[0]: TemplateElement[4,10] value={"raw":"<D s={","cooked":"<D s={"}
              quasis[1]: TemplateElement[16,20] value={"raw":"} />","cooked":"} />"} tail
              expressions: MemberExpression[12,15]
                object: Identifier[12,13] name="p"
                property: Identifier[14,15] name="s"
            elements[1]: TemplateLiteral[23,35]
              quasis[0]: TemplateElement[24,29] value={"raw":"Only ","cooked":"Only "}
              quasis[1]: TemplateElement[33,34] value={"raw":".","cooked":"."} tail
              expressions: Identifier[31,32] name="m"
            elements[2]: Literal[37,39] raw="\"\""
            elements[3]: Literal[41,47] value="End." raw="\"End.\""
          property: Identifier[49,53] name="join"
        arguments: Literal[54,58] value="\n" raw="\"\\n\""
  body[1]: ExpressionStatement[62,97]
    expression: CallExpression[62,96]
      callee: Identifier[62,63] name="f"
      arguments: CallExpression[64,95]
        callee: MemberExpression[64,91]
          object: ArrayExpression[64,86]
            elements[0]: TemplateLiteral[65,69]
              quasis: TemplateElement[66,68] value={"raw":"a<","cooked":"a<"} tail
            elements[1]: TemplateLiteral[71,85]
              quasis[0]: TemplateElement[72,80] value={"raw":"/script>","cooked":"/script>"}
              quasis[1]: TemplateElement[84,84] value={"raw":"","cooked":""} tail
              expressions: Identifier[82,83] name="x"
          property: Identifier[87,91] name="join"
        arguments: Literal[92,94] raw="\"\""
  body[2]: ExpressionStatement[98,129]
    expression: CallExpression[98,128]
      callee: Identifier[98,99] name="f"
      arguments: CallExpression[100,127]
        callee: MemberExpression[100,123]
          object: ArrayExpression[100,118]
            elements[0]: TemplateLiteral[101,106]
              quasis: TemplateElement[102,105] value={"raw":"a<!","cooked":"a<!"} tail
            elements[1]: TemplateLiteral[108,117]
              quasis[0]: TemplateElement[109,112] value={"raw":"-- ","cooked":"-- "}
              quasis[1]: TemplateElement[116,116] value={"raw":"","cooked":""} tail
              expressions: Identifier[114,115] name="x"
          property: Identifier[119,123] name="join"
        arguments: Literal[124,126] raw="\"\""
  body[3]: ExpressionStatement[130,160]
    expression: CallExpression[130,159]
      callee: Identifier[130,131] name="f"
      arguments: CallExpression[132,158]
        callee: MemberExpression[132,154]
          object: ArrayExpression[132,149]
            elements[0]: TemplateLiteral[133,138]
              quasis: TemplateElement[134,137] value={"raw":"a--","cooked":"a--"} tail
            elements[1]: TemplateLiteral[140,148]
              quasis[0]: TemplateElement[141,143] value={"raw":"> ","cooked":"> "}
              quasis[1]: TemplateElement[147,147] value={"raw":"","cooked":""} tail
              expressions: Identifier[145,146] name="x"
          property: Identifier[150,154] name="join"
        arguments: Literal[155,157] raw="\"\""
  body[4]: ExpressionStatement[161,196]
    expression: CallExpression[161,195]
      callee: Identifier[161,162] name="f"
      arguments: CallExpression[163,194]
        callee: MemberExpression[163,190]
          object: ArrayExpression[163,185]
            elements[0]: TemplateLiteral[164,172]
              quasis[0]: TemplateElement[165,167] value={"raw":"a<","cooked":"a<"}
              quasis[1]: TemplateElement[171,171] value={"raw":"","cooked":""} tail
              expressions: Identifier[169,170] name="x"
            elements[1]: Literal[174,184] value="/script>" raw="\"/script>\""
          property: Identifier[186,190] name="join"
        arguments: Literal[191,193] raw="\"\""
  body[5]: ExpressionStatement[197,232]
    expression: CallExpression[197,231]
      callee: Identifier[197,198] name="f"
      arguments: CallExpression[199,230]
        callee: MemberExpression[199,226]
          object: ArrayExpression[199,221]
            elements[0]: TemplateLiteral[200,208]
              quasis[0]: TemplateElement[201,202] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[206,207] value={"raw":"<","cooked":"<"} tail
              expressions: Identifier[204,205] name="x"
            elements[1]: Literal[210,220] value="/script " raw="\"/script \""
          property: Identifier[222,226] name="join"
        arguments: Literal[227,229] raw="\"\""
  body[6]: ExpressionStatement[233,264]
    expression: CallExpression[233,263]
      callee: Identifier[233,234] name="f"
      arguments: CallExpression[235,262]
        callee: MemberExpression[235,258]
          object: ArrayExpression[235,253]
            elements[0]: TemplateLiteral[236,247]
              quasis[0]: TemplateElement[237,242] value={"raw":"<!-- ","cooked":"<!-- "}
              quasis[1]: TemplateElement[246,246] value={"raw":"","cooked":""} tail
              expressions: Identifier[244,245] name="x"
            elements[1]: Literal[249,252] value="b" raw="\"b\""
          property: Identifier[254,258] name="join"
        arguments: Literal[259,261] raw="\"\""
  body[7]: ExpressionStatement[265,297]
    expression: CallExpression[265,296]
      callee: Identifier[265,266] name="f"
      arguments: CallExpression[267,295]
        callee: MemberExpression[267,291]
          object: ArrayExpression[267,286]
            elements[0]: TemplateLiteral[268,275]
              quasis[0]: TemplateElement[269,270] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[274,274] value={"raw":"","cooked":""} tail
              expressions: Identifier[272,273] name="x"
            elements[1]: Literal[277,285] value="<!-- b" raw="\"<!-- b\""
          property: Identifier[287,291] name="join"
        arguments: Literal[292,294] raw="\"\""
  body[8]: ExpressionStatement[298,331]
    expression: CallExpression[298,330]
      callee: Identifier[298,299] name="f"
      arguments: CallExpression[300,329]
        callee: MemberExpression[300,325]
          object: ArrayExpression[300,320]
            elements[0]: TemplateLiteral[301,306]
              quasis: TemplateElement[302,305] value={"raw":"a<!","cooked":"a<!"} tail
            elements[1]: UpdateExpression[308,311] prefix operator="--"
              argument: Identifier[310,311] name="x"
            elements[2]: TemplateLiteral[313,319]
              quasis[0]: TemplateElement[314,314] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[318,318] value={"raw":"","cooked":""} tail
              expressions: Identifier[316,317] name="y"
          property: Identifier[321,325] name="join"
        arguments: Literal[326,328] raw="\"\""
  body[9]: ExpressionStatement[332,362]
    expression: CallExpression[332,361]
      callee: Identifier[332,333] name="f"
      arguments: CallExpression[334,360]
        callee: MemberExpression[334,356]
          object: ArrayExpression[334,351]
            elements[0]: Literal[335,342] value="a<!--" raw="\"a<!--\""
            elements[1]: TemplateLiteral[344,350]
              quasis[0]: TemplateElement[345,345] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[349,349] value={"raw":"","cooked":""} tail
              expressions: Identifier[347,348] name="x"
          property: Identifier[352,356] name="join"
        arguments: Literal[357,359] raw="\"\""
  body[10]: ExpressionStatement[363,394]
    expression: CallExpression[363,393]
      callee: Identifier[363,364] name="f"
      arguments: CallExpression[365,392]
        callee: MemberExpression[365,388]
          object: ArrayExpression[365,383]
            elements[0]: TemplateLiteral[366,372]
              quasis: TemplateElement[367,371] value={"raw":"a--!","cooked":"a--!"} tail
            elements[1]: TemplateLiteral[374,382]
              quasis[0]: TemplateElement[375,377] value={"raw":"> ","cooked":"> "}
              quasis[1]: TemplateElement[381,381] value={"raw":"","cooked":""} tail
              expressions: Identifier[379,380] name="x"
          property: Identifier[384,388] name="join"
        arguments: Literal[389,391] raw="\"\""
  body[11]: ExpressionStatement[395,443]
    expression: CallExpression[395,442]
      callee: Identifier[395,396] name="f"
      arguments: CallExpression[397,441]
        callee: MemberExpression[397,437]
          object: ArrayExpression[397,432]
            elements[0]: Literal[398,405] value="</scr" raw="\"</scr\""
            elements[1]: BinaryExpression[407,423] operator="+"
              left: TemplateLiteral[407,417]
                quasis[0]: TemplateElement[408,412] value={"raw":"ipt>","cooked":"ipt>"}
                quasis[1]: TemplateElement[416,416] value={"raw":"","cooked":""} tail
                expressions: Identifier[414,415] name="x"
              right: Literal[420,423] value="!" raw="\"!\""
            elements[2]: TemplateLiteral[425,431]
              quasis[0]: TemplateElement[426,426] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[430,430] value={"raw":"","cooked":""} tail
              expressions: Identifier[428,429] name="y"
          property: Identifier[433,437] name="join"
        arguments: Literal[438,440] raw="\"\""
  body[12]: ExpressionStatement[444,478]
    expression: CallExpression[444,477]
      callee: Identifier[444,445] name="f"
      arguments: CallExpression[446,476]
        callee: MemberExpression[446,472]
          object: ArrayExpression[446,467]
            elements[0]: BinaryExpression[447,461] operator="+"
              left: Identifier[447,448] name="x"
              right: Literal[451,461] value="</script" raw="\"</script\""
            elements[1]: Literal[463,466] value="/" raw="\"/\""
          property: Identifier[468,472] name="join"
        arguments: Literal[473,475] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
f([`<D s={${p.s}} />`, `Only ${m}.`, "", "End."].join("\n"));
f([`a<`, `/script>${x}`].join(""));
f([`a<!`, `-- ${x}`].join(""));
f([`a--`, `> ${x}`].join(""));
f([`a<${x}`, "/script>"].join(""));
f([`a${x}<`, "/script "].join(""));
f([`\x3c!-- ${x}`, "b"].join(""));
f([`a${x}`, "\x3c!-- b"].join(""));
f([`a<!`, --x, `${y}`].join(""));
f(["a\x3c!--", `${x}`].join(""));
f([`a--!`, `> ${x}`].join(""));
f(["</scr", `ipt>${x}` + "!", `${y}`].join(""));
f([x + "</script", "/"].join(""));
```

## prints {"mode":"minify"}: code

```
f([`<D s={${p.s}} />`,`Only ${m}.`,"","End."].join("\n"));f([`a<`,`/script>${x}`].join(""));f([`a<!`,`-- ${x}`].join(""));f([`a--`,`> ${x}`].join(""));f([`a<${x}`,"/script>"].join(""));f([`a${x}<`,"/script "].join(""));f([`\x3c!-- ${x}`,"b"].join(""));f([`a${x}`,"\x3c!-- b"].join(""));f([`a<!`,--x,`${y}`].join(""));f(["a\x3c!--",`${x}`].join(""));f([`a--!`,`> ${x}`].join(""));f(["</scr",`ipt>${x}`+"!",`${y}`].join(""));f([x+"</script","/"].join(""));
```

## prints {"mode":"minify","inlinesNames":true}: code

```
f([`<D s={${p.s}} />`,`Only ${m}.`,"","End."].join("\n"));f([`a<`,`/script>${x}`].join(""));f([`a<!`,`-- ${x}`].join(""));f([`a--`,`> ${x}`].join(""));f([`a<${x}`,"/script>"].join(""));f([`a${x}<`,"/script "].join(""));f([`\x3c!-- ${x}`,"b"].join(""));f([`a${x}`,"\x3c!-- b"].join(""));f([`a<!`,--x,`${y}`].join(""));f(["a\x3c!--",`${x}`].join(""));f([`a--!`,`> ${x}`].join(""));f(["</scr",`ipt>${x}`+"!",`${y}`].join(""));f([x+"</script","/"].join(""));
```

## prints {"mode":"copy"}: code

```
f([`<D s={${p.s}} />`, `Only ${m}.`, "", "End."].join("\n"));
f([`a<`, `/script>${x}`].join(""));
f([`a<!`, `-- ${x}`].join(""));
f([`a--`, `> ${x}`].join(""));
f([`a<${x}`, "/script>"].join(""));
f([`a${x}<`, "/script "].join(""));
f([`<!-- ${x}`, "b"].join(""));
f([`a${x}`, "<!-- b"].join(""));
f([`a<!`, --x, `${y}`].join(""));
f(["a<!--", `${x}`].join(""));
f([`a--!`, `> ${x}`].join(""));
f(["</scr", `ipt>${x}` + "!", `${y}`].join(""));
f([x + "</script", "/"].join(""));

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
f(`<D s={${p.s}} />\nOnly ${m}.\n\nEnd.`),f(["a<",`/script>${x}`].join("")),f(["a<!",`-- ${x}`].join("")),f(["a--",`> ${x}`].join("")),f(`a<${x}/script>`),f([`a${x}<`,"/script "].join("")),f(`\x3c!-- ${x}b`),f(`a${x}\x3c!-- b`),f(`a<!${--x}${y}`),f(`a\x3c!--${x}`),f(["a--!",`> ${x}`].join("")),f(["</scr",`ipt>${x}!`,`${y}`].join("")),f([x+"</script","/"].join(""));
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"inline_script":false}}: code

```
f(`<D s={${p.s}} />\nOnly ${m}.\n\nEnd.`),f(`a<${`/script>${x}`}`),f(`a<!${`-- ${x}`}`),f(`a--> ${x}`),f(`a<${x}/script>`),f(`${`a${x}<`}/script `),f(`<!-- ${x}b`),f(`a${x}<!-- b`),f(`a<!${--x}${y}`),f(`a<!--${x}`),f(`a--!> ${x}`),f(`</script>${x}!${y}`),f(x+"</script/");
```
