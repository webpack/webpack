## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] var[20,23] name[24,25] =[26,27] [[28,29] name[29,30] +/-[31,32] string[33,36|34,35]="a" ,[36,37] +/-[38,39] name[39,40] ][40,41] .[41,42] name[42,46] ([46,47] string[47,49|48,48]="" )[49,50] ;[50,51] name[53,54] _=[55,57] [[58,59] name[59,60] +/-[61,62] string[63,66|64,65]="b" ,[66,67] +/-[68,69] name[69,70] ][70,71] .[71,72] name[72,76] ([76,77] string[77,79|78,78]="" )[79,80] ;[80,81] var[83,86] name[87,88] =[89,90] {[91,92] name[93,94] :[94,95] [[96,97] name[97,98] +/-[99,100] string[101,104|102,103]="c" ,[104,105] +/-[106,107] name[107,108] ][108,109] .[109,110] name[110,114] ([114,115] string[115,117|116,116]="" )[117,118] }[119,120] ;[120,121] var[123,126] name[127,128] =[129,130] ([131,132] )[132,133] =>[134,136] [[137,138] name[138,139] +/-[140,141] string[142,145|143,144]="d" ,[145,146] +/-[147,148] name[148,149] ][149,150] .[150,151] name[151,155] ([155,156] string[156,158|157,157]="" )[158,159] ;[159,160] var[162,165] name[166,167] =[168,169] name[170,171] ?[172,173] [[174,175] name[175,176] +/-[177,178] string[179,182|180,181]="e" ,[182,183] +/-[184,185] name[185,186] ][186,187] .[187,188] name[188,192] ([192,193] string[193,195|194,194]="" )[195,196] :[197,198] [[199,200] name[200,201] +/-[202,203] string[204,207|205,206]="f" ,[207,208] +/-[209,210] name[210,211] ][211,212] .[212,213] name[213,217] ([217,218] string[218,220|219,219]="" )[220,221] ;[221,222] var[224,227] name[228,229] =[230,231] name[232,233] &&[234,236] [[237,238] name[238,239] +/-[240,241] string[242,245|243,244]="g" ,[245,246] +/-[247,248] name[248,249] ][249,250] .[250,251] name[251,255] ([255,256] string[256,258|257,257]="" )[258,259] ;[259,260] var[262,265] name[266,267] =[268,269] [[270,271] name[271,272] +/-[273,274] string[275,278|276,277]="h" ,[278,279] +/-[280,281] name[281,282] ][282,283] .[283,284] name[284,288] ([288,289] string[289,291|290,290]="" )[291,292] </>/<=/>=[293,294] name[295,296] ;[296,297] var[299,302] name[303,304] =[305,306] `[307,308] template[308,308] ${[308,310] [[310,311] name[311,312] +/-[313,314] string[315,318|316,317]="i" ,[318,319] +/-[320,321] name[321,322] ][322,323] .[323,324] name[324,328] ([328,329] string[329,331|330,330]="" )[331,332] }[332,333] template[333,334] `[334,335] ;[335,336] name[338,345] .[345,346] name[346,349] ([349,350] name[350,351] ,[351,352] name[353,354] .[354,355] name[355,356] ,[356,357] name[358,359] ([359,360] )[360,361] ,[361,362] name[363,364] ,[364,365] name[366,367] ,[367,368] name[369,370] ,[370,371] name[372,373] ,[373,374] [[375,376] [[376,377] name[377,378] +/-[379,380] string[381,384|382,383]="j" ,[384,385] +/-[386,387] name[387,388] ][388,389] .[389,390] name[390,394] ([394,395] string[395,397|396,396]="" )[397,398] ][398,399] ,[399,400] new[401,404] name[405,411] ([411,412] [[412,413] name[413,414] +/-[415,416] string[417,420|418,419]="k" ,[420,421] +/-[422,423] name[423,424] ][424,425] .[425,426] name[426,430] ([430,431] string[431,433|432,432]="" )[433,434] )[434,435] +/-[436,437] string[438,440|439,439]="" )[440,441] ;[441,442] return[444,450] [[451,452] name[452,453] +/-[454,455] string[456,459|457,458]="l" ,[459,460] +/-[461,462] name[462,463] ][463,464] .[464,465] name[465,469] ([469,470] string[470,472|471,471]="" )[472,473] +/-[474,475] [[476,477] name[477,478] +/-[479,480] string[481,484|482,483]="m" ,[484,485] +/-[486,487] name[487,488] ][488,489] .[489,490] name[490,494] ([494,495] string[495,497|496,496]="" )[497,498] ;[498,499] }[500,501] name[502,509] .[509,510] name[510,513] ([513,514] name[514,515] ([515,516] num[516,517] ,[517,518] num[519,520] )[520,521] )[521,522] ;[522,523] end=524
```

## parses: tree

```
Program[0,524] sourceType="module"
  body[0]: FunctionDeclaration[0,501]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[14,15] name="y"
    body: BlockStatement[17,501]
      body[0]: VariableDeclaration[20,51] kind="var"
        declarations: VariableDeclarator[24,50]
          id: Identifier[24,25] name="a"
          init: CallExpression[28,50]
            callee: MemberExpression[28,46]
              object: ArrayExpression[28,41]
                elements[0]: BinaryExpression[29,36] operator="+"
                  left: Identifier[29,30] name="x"
                  right: Literal[33,36] value="a" raw="\"a\""
                elements[1]: UnaryExpression[38,40] prefix operator="-"
                  argument: Identifier[39,40] name="y"
              property: Identifier[42,46] name="join"
            arguments: Literal[47,49] raw="\"\""
      body[1]: ExpressionStatement[53,81]
        expression: AssignmentExpression[53,80] operator="+="
          left: Identifier[53,54] name="a"
          right: CallExpression[58,80]
            callee: MemberExpression[58,76]
              object: ArrayExpression[58,71]
                elements[0]: BinaryExpression[59,66] operator="+"
                  left: Identifier[59,60] name="x"
                  right: Literal[63,66] value="b" raw="\"b\""
                elements[1]: UnaryExpression[68,70] prefix operator="-"
                  argument: Identifier[69,70] name="y"
              property: Identifier[72,76] name="join"
            arguments: Literal[77,79] raw="\"\""
      body[2]: VariableDeclaration[83,121] kind="var"
        declarations: VariableDeclarator[87,120]
          id: Identifier[87,88] name="o"
          init: ObjectExpression[91,120]
            properties: Property[93,118] kind="init"
              key: Identifier[93,94] name="k"
              value: CallExpression[96,118]
                callee: MemberExpression[96,114]
                  object: ArrayExpression[96,109]
                    elements[0]: BinaryExpression[97,104] operator="+"
                      left: Identifier[97,98] name="x"
                      right: Literal[101,104] value="c" raw="\"c\""
                    elements[1]: UnaryExpression[106,108] prefix operator="-"
                      argument: Identifier[107,108] name="y"
                  property: Identifier[110,114] name="join"
                arguments: Literal[115,117] raw="\"\""
      body[3]: VariableDeclaration[123,160] kind="var"
        declarations: VariableDeclarator[127,159]
          id: Identifier[127,128] name="g"
          init: ArrowFunctionExpression[131,159] expression
            body: CallExpression[137,159]
              callee: MemberExpression[137,155]
                object: ArrayExpression[137,150]
                  elements[0]: BinaryExpression[138,145] operator="+"
                    left: Identifier[138,139] name="x"
                    right: Literal[142,145] value="d" raw="\"d\""
                  elements[1]: UnaryExpression[147,149] prefix operator="-"
                    argument: Identifier[148,149] name="y"
                property: Identifier[151,155] name="join"
              arguments: Literal[156,158] raw="\"\""
      body[4]: VariableDeclaration[162,222] kind="var"
        declarations: VariableDeclarator[166,221]
          id: Identifier[166,167] name="c"
          init: ConditionalExpression[170,221]
            test: Identifier[170,171] name="y"
            consequent: CallExpression[174,196]
              callee: MemberExpression[174,192]
                object: ArrayExpression[174,187]
                  elements[0]: BinaryExpression[175,182] operator="+"
                    left: Identifier[175,176] name="x"
                    right: Literal[179,182] value="e" raw="\"e\""
                  elements[1]: UnaryExpression[184,186] prefix operator="-"
                    argument: Identifier[185,186] name="y"
                property: Identifier[188,192] name="join"
              arguments: Literal[193,195] raw="\"\""
            alternate: CallExpression[199,221]
              callee: MemberExpression[199,217]
                object: ArrayExpression[199,212]
                  elements[0]: BinaryExpression[200,207] operator="+"
                    left: Identifier[200,201] name="x"
                    right: Literal[204,207] value="f" raw="\"f\""
                  elements[1]: UnaryExpression[209,211] prefix operator="-"
                    argument: Identifier[210,211] name="y"
                property: Identifier[213,217] name="join"
              arguments: Literal[218,220] raw="\"\""
      body[5]: VariableDeclaration[224,260] kind="var"
        declarations: VariableDeclarator[228,259]
          id: Identifier[228,229] name="l"
          init: LogicalExpression[232,259] operator="&&"
            left: Identifier[232,233] name="y"
            right: CallExpression[237,259]
              callee: MemberExpression[237,255]
                object: ArrayExpression[237,250]
                  elements[0]: BinaryExpression[238,245] operator="+"
                    left: Identifier[238,239] name="x"
                    right: Literal[242,245] value="g" raw="\"g\""
                  elements[1]: UnaryExpression[247,249] prefix operator="-"
                    argument: Identifier[248,249] name="y"
                property: Identifier[251,255] name="join"
              arguments: Literal[256,258] raw="\"\""
      body[6]: VariableDeclaration[262,297] kind="var"
        declarations: VariableDeclarator[266,296]
          id: Identifier[266,267] name="b"
          init: BinaryExpression[270,296] operator="<"
            left: CallExpression[270,292]
              callee: MemberExpression[270,288]
                object: ArrayExpression[270,283]
                  elements[0]: BinaryExpression[271,278] operator="+"
                    left: Identifier[271,272] name="x"
                    right: Literal[275,278] value="h" raw="\"h\""
                  elements[1]: UnaryExpression[280,282] prefix operator="-"
                    argument: Identifier[281,282] name="y"
                property: Identifier[284,288] name="join"
              arguments: Literal[289,291] raw="\"\""
            right: Identifier[295,296] name="y"
      body[7]: VariableDeclaration[299,336] kind="var"
        declarations: VariableDeclarator[303,335]
          id: Identifier[303,304] name="t"
          init: TemplateLiteral[307,335]
            quasis[0]: TemplateElement[308,308] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[333,334] value={"raw":"!","cooked":"!"} tail
            expressions: CallExpression[310,332]
              callee: MemberExpression[310,328]
                object: ArrayExpression[310,323]
                  elements[0]: BinaryExpression[311,318] operator="+"
                    left: Identifier[311,312] name="x"
                    right: Literal[315,318] value="i" raw="\"i\""
                  elements[1]: UnaryExpression[320,322] prefix operator="-"
                    argument: Identifier[321,322] name="y"
                property: Identifier[324,328] name="join"
              arguments: Literal[329,331] raw="\"\""
      body[8]: ExpressionStatement[338,442]
        expression: CallExpression[338,441]
          callee: MemberExpression[338,349]
            object: Identifier[338,345] name="console"
            property: Identifier[346,349] name="log"
          arguments[0]: Identifier[350,351] name="a"
          arguments[1]: MemberExpression[353,356]
            object: Identifier[353,354] name="o"
            property: Identifier[355,356] name="k"
          arguments[2]: CallExpression[358,361]
            callee: Identifier[358,359] name="g"
          arguments[3]: Identifier[363,364] name="c"
          arguments[4]: Identifier[366,367] name="l"
          arguments[5]: Identifier[369,370] name="b"
          arguments[6]: Identifier[372,373] name="t"
          arguments[7]: ArrayExpression[375,399]
            elements: CallExpression[376,398]
              callee: MemberExpression[376,394]
                object: ArrayExpression[376,389]
                  elements[0]: BinaryExpression[377,384] operator="+"
                    left: Identifier[377,378] name="x"
                    right: Literal[381,384] value="j" raw="\"j\""
                  elements[1]: UnaryExpression[386,388] prefix operator="-"
                    argument: Identifier[387,388] name="y"
                property: Identifier[390,394] name="join"
              arguments: Literal[395,397] raw="\"\""
          arguments[8]: BinaryExpression[401,440] operator="+"
            left: NewExpression[401,435]
              callee: Identifier[405,411] name="String"
              arguments: CallExpression[412,434]
                callee: MemberExpression[412,430]
                  object: ArrayExpression[412,425]
                    elements[0]: BinaryExpression[413,420] operator="+"
                      left: Identifier[413,414] name="x"
                      right: Literal[417,420] value="k" raw="\"k\""
                    elements[1]: UnaryExpression[422,424] prefix operator="-"
                      argument: Identifier[423,424] name="y"
                  property: Identifier[426,430] name="join"
                arguments: Literal[431,433] raw="\"\""
            right: Literal[438,440] raw="\"\""
      body[9]: ReturnStatement[444,499]
        argument: BinaryExpression[451,498] operator="+"
          left: CallExpression[451,473]
            callee: MemberExpression[451,469]
              object: ArrayExpression[451,464]
                elements[0]: BinaryExpression[452,459] operator="+"
                  left: Identifier[452,453] name="x"
                  right: Literal[456,459] value="l" raw="\"l\""
                elements[1]: UnaryExpression[461,463] prefix operator="-"
                  argument: Identifier[462,463] name="y"
              property: Identifier[465,469] name="join"
            arguments: Literal[470,472] raw="\"\""
          right: CallExpression[476,498]
            callee: MemberExpression[476,494]
              object: ArrayExpression[476,489]
                elements[0]: BinaryExpression[477,484] operator="+"
                  left: Identifier[477,478] name="x"
                  right: Literal[481,484] value="m" raw="\"m\""
                elements[1]: UnaryExpression[486,488] prefix operator="-"
                  argument: Identifier[487,488] name="y"
              property: Identifier[490,494] name="join"
            arguments: Literal[495,497] raw="\"\""
  body[1]: ExpressionStatement[502,523]
    expression: CallExpression[502,522]
      callee: MemberExpression[502,513]
        object: Identifier[502,509] name="console"
        property: Identifier[510,513] name="log"
      arguments: CallExpression[514,521]
        callee: Identifier[514,515] name="f"
        arguments[0]: Literal[516,517] value=1 raw="1"
        arguments[1]: Literal[519,520] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(x, y) {
  var a = [x + "a", -y].join("");
  a += [x + "b", -y].join("");
  var o = { k: [x + "c", -y].join("") };
  var g = () => [x + "d", -y].join("");
  var c = y ? [x + "e", -y].join("") : [x + "f", -y].join("");
  var l = y && [x + "g", -y].join("");
  var b = [x + "h", -y].join("") < y;
  var t = `${[x + "i", -y].join("")}!`;
  console.log(
    a,
    o.k,
    g(),
    c,
    l,
    b,
    t,
    [[x + "j", -y].join("")],
    new String([x + "k", -y].join("")) + ""
  );
  return [x + "l", -y].join("") + [x + "m", -y].join("");
}
console.log(f(1, 2));
```

## prints {"mode":"minify"}: code

```
function f(x,y){var a=[x+"a",-y].join("");a+=[x+"b",-y].join("");var o={k:[x+"c",-y].join("")};var g=()=>[x+"d",-y].join("");var c=y?[x+"e",-y].join(""):[x+"f",-y].join("");var l=y&&[x+"g",-y].join("");var b=[x+"h",-y].join("")<y;var t=`${[x+"i",-y].join("")}!`;console.log(a,o.k,g(),c,l,b,t,[[x+"j",-y].join("")],new String([x+"k",-y].join(""))+"");return[x+"l",-y].join("")+[x+"m",-y].join("")}console.log(f(1,2));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,y){var a=x+"a"+-y;a+=x+"b"+-y;var o={k:x+"c"+-y},c=y?x+"e"+-y:x+"f"+-y,l=y&&x+"g"+-y,b=x+"h"+-y<y,t=`${x+"i"+-y}!`;return console.log(a,o.k,x+"d"+-y,c,l,b,t,[x+"j"+-y],new String(x+"k"+-y)+""),x+"l"+-y+(x+"m"+-y)}console.log(f(1,2));
```

## prints {"mode":"copy"}: code

```
function f(x, y) {
	var a = [x + "a", -y].join("");
	a += [x + "b", -y].join("");
	var o = { k: [x + "c", -y].join("") };
	var g = () => [x + "d", -y].join("");
	var c = y ? [x + "e", -y].join("") : [x + "f", -y].join("");
	var l = y && [x + "g", -y].join("");
	var b = [x + "h", -y].join("") < y;
	var t = `${[x + "i", -y].join("")}!`;
	console.log(a, o.k, g(), c, l, b, t, [[x + "j", -y].join("")], new String([x + "k", -y].join("")) + "");
	return [x + "l", -y].join("") + [x + "m", -y].join("");
}
console.log(f(1, 2));

```
