## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] ,[18,19] name[20,25] )[25,26] {[27,28] switch[30,36] ([37,38] name[38,42] )[42,43] {[44,45] case[48,52] string[53,60|54,59]="paste" :[60,61] return[65,71] null[72,76] ;[76,77] case[80,84] string[85,95|86,94]="keypress" :[95,96] if[100,102] ([103,104] name[104,109] .[109,110] name[110,114] )[114,115] return[116,122] name[123,128] .[128,129] name[129,133] ;[133,134] return[138,144] null[145,149] ;[149,150] case[153,157] string[158,174|159,173]="compositionend" :[174,175] return[179,185] name[186,191] .[191,192] name[192,196] ;[196,197] default[200,207] :[207,208] return[212,218] null[219,223] ;[223,224] }[226,227] }[228,229] function[230,238] name[239,246] ([246,247] name[247,251] ,[251,252] name[253,258] )[258,259] {[260,261] switch[263,269] ([270,271] name[271,275] )[275,276] {[277,278] case[281,285] string[286,293|287,292]="paste" :[293,294] return[298,304] null[305,309] ;[309,310] case[313,317] name[318,323] :[323,324] return[328,334] num[335,336] ;[336,337] default[340,347] :[347,348] return[352,358] null[359,363] ;[363,364] }[366,367] }[368,369] name[370,377] .[377,378] name[378,381] ([381,382] name[384,388] ([388,389] string[389,396|390,395]="paste" ,[396,397] {[398,399] }[399,400] )[400,401] ,[401,402] name[404,408] ([408,409] string[409,419|410,418]="keypress" ,[419,420] {[421,422] name[423,427] :[427,428] string[429,432|430,431]="a" }[433,434] )[434,435] ,[435,436] name[438,442] ([442,443] string[443,459|444,458]="compositionend" ,[459,460] {[461,462] name[463,467] :[467,468] string[469,472|470,471]="d" }[473,474] )[474,475] ,[475,476] name[478,482] ([482,483] string[483,490|484,489]="other" ,[490,491] {[492,493] }[493,494] )[494,495] ,[495,496] name[498,505] ([505,506] string[506,513|507,512]="paste" ,[513,514] string[515,522|516,521]="paste" )[522,523] ,[523,524] name[526,533] ([533,534] string[534,537|535,536]="x" ,[537,538] string[539,542|540,541]="x" )[542,543] ,[543,544] name[546,553] ([553,554] string[554,557|555,556]="y" ,[557,558] string[559,562|560,561]="x" )[562,563] )[564,565] ;[565,566] end=567
```

## parses: tree

```
Program[0,567] sourceType="module"
  body[0]: FunctionDeclaration[0,229]
    id: Identifier[9,13] name="kind"
    params[0]: Identifier[14,18] name="name"
    params[1]: Identifier[20,25] name="event"
    body: BlockStatement[27,229]
      body: SwitchStatement[30,227]
        discriminant: Identifier[38,42] name="name"
        cases[0]: SwitchCase[48,77]
          test: Literal[53,60] value="paste" raw="\"paste\""
          consequent: ReturnStatement[65,77]
            argument: Literal[72,76] raw="null"
        cases[1]: SwitchCase[80,150]
          test: Literal[85,95] value="keypress" raw="\"keypress\""
          consequent[0]: IfStatement[100,134]
            test: MemberExpression[104,114]
              object: Identifier[104,109] name="event"
              property: Identifier[110,114] name="char"
            consequent: ReturnStatement[116,134]
              argument: MemberExpression[123,133]
                object: Identifier[123,128] name="event"
                property: Identifier[129,133] name="char"
          consequent[1]: ReturnStatement[138,150]
            argument: Literal[145,149] raw="null"
        cases[2]: SwitchCase[153,197]
          test: Literal[158,174] value="compositionend" raw="\"compositionend\""
          consequent: ReturnStatement[179,197]
            argument: MemberExpression[186,196]
              object: Identifier[186,191] name="event"
              property: Identifier[192,196] name="data"
        cases[3]: SwitchCase[200,224]
          consequent: ReturnStatement[212,224]
            argument: Literal[219,223] raw="null"
  body[1]: FunctionDeclaration[230,369]
    id: Identifier[239,246] name="unknown"
    params[0]: Identifier[247,251] name="name"
    params[1]: Identifier[253,258] name="other"
    body: BlockStatement[260,369]
      body: SwitchStatement[263,367]
        discriminant: Identifier[271,275] name="name"
        cases[0]: SwitchCase[281,310]
          test: Literal[286,293] value="paste" raw="\"paste\""
          consequent: ReturnStatement[298,310]
            argument: Literal[305,309] raw="null"
        cases[1]: SwitchCase[313,337]
          test: Identifier[318,323] name="other"
          consequent: ReturnStatement[328,337]
            argument: Literal[335,336] value=1 raw="1"
        cases[2]: SwitchCase[340,364]
          consequent: ReturnStatement[352,364]
            argument: Literal[359,363] raw="null"
  body[2]: ExpressionStatement[370,566]
    expression: CallExpression[370,565]
      callee: MemberExpression[370,381]
        object: Identifier[370,377] name="console"
        property: Identifier[378,381] name="log"
      arguments[0]: CallExpression[384,401]
        callee: Identifier[384,388] name="kind"
        arguments[0]: Literal[389,396] value="paste" raw="\"paste\""
        arguments[1]: ObjectExpression[398,400]
      arguments[1]: CallExpression[404,435]
        callee: Identifier[404,408] name="kind"
        arguments[0]: Literal[409,419] value="keypress" raw="\"keypress\""
        arguments[1]: ObjectExpression[421,434]
          properties: Property[423,432] kind="init"
            key: Identifier[423,427] name="char"
            value: Literal[429,432] value="a" raw="\"a\""
      arguments[2]: CallExpression[438,475]
        callee: Identifier[438,442] name="kind"
        arguments[0]: Literal[443,459] value="compositionend" raw="\"compositionend\""
        arguments[1]: ObjectExpression[461,474]
          properties: Property[463,472] kind="init"
            key: Identifier[463,467] name="data"
            value: Literal[469,472] value="d" raw="\"d\""
      arguments[3]: CallExpression[478,495]
        callee: Identifier[478,482] name="kind"
        arguments[0]: Literal[483,490] value="other" raw="\"other\""
        arguments[1]: ObjectExpression[492,494]
      arguments[4]: CallExpression[498,523]
        callee: Identifier[498,505] name="unknown"
        arguments[0]: Literal[506,513] value="paste" raw="\"paste\""
        arguments[1]: Literal[515,522] value="paste" raw="\"paste\""
      arguments[5]: CallExpression[526,543]
        callee: Identifier[526,533] name="unknown"
        arguments[0]: Literal[534,537] value="x" raw="\"x\""
        arguments[1]: Literal[539,542] value="x" raw="\"x\""
      arguments[6]: CallExpression[546,563]
        callee: Identifier[546,553] name="unknown"
        arguments[0]: Literal[554,557] value="y" raw="\"y\""
        arguments[1]: Literal[559,562] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
function kind(name, event) {
  switch (name) {
    case "paste":
      return null;
    case "keypress":
      if (event.char) return event.char;
      return null;
    case "compositionend":
      return event.data;
    default:
      return null;
  }
}
function unknown(name, other) {
  switch (name) {
    case "paste":
      return null;
    case other:
      return 1;
    default:
      return null;
  }
}
console.log(
  kind("paste", {}),
  kind("keypress", { char: "a" }),
  kind("compositionend", { data: "d" }),
  kind("other", {}),
  unknown("paste", "paste"),
  unknown("x", "x"),
  unknown("y", "x")
);
```

## prints {"mode":"minify"}: code

```
function kind(name,event){switch(name){case"paste":return null;case"keypress":if(event.char)return event.char;return null;case"compositionend":return event.data;default:return null}}function unknown(name,other){switch(name){case"paste":return null;case other:return 1;default:return null}}console.log(kind("paste",{}),kind("keypress",{char:"a"}),kind("compositionend",{data:"d"}),kind("other",{}),unknown("paste","paste"),unknown("x","x"),unknown("y","x"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function kind(name,event){switch(name){default:return null;case"keypress":if(event.char)return event.char;return null;case"compositionend":return event.data}}function unknown(name,other){switch(name){case"paste":return null;case other:return 1;default:return null}}console.log(kind("paste",{}),kind("keypress",{char:"a"}),kind("compositionend",{data:"d"}),kind("other",{}),unknown("paste","paste"),unknown("x","x"),unknown("y","x"));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function kind(name,event){switch(name){default:return null;case`keypress`:if(event.char)return event.char;return null;case`compositionend`:return event.data}}function unknown(name,other){switch(name){case`paste`:return null;case other:return 1;default:return null}}console.log(kind(`paste`,{}),kind(`keypress`,{char:`a`}),kind(`compositionend`,{data:`d`}),kind(`other`,{}),unknown(`paste`,`paste`),unknown(`x`,`x`),unknown(`y`,`x`));
```

## prints {"mode":"copy"}: code

```
function kind(name, event) {
	switch (name) {
		case "paste":
			return null;
		case "keypress":
			if (event.char) return event.char;
			return null;
		case "compositionend":
			return event.data;
		default:
			return null;
	}
}
function unknown(name, other) {
	switch (name) {
		case "paste":
			return null;
		case other:
			return 1;
		default:
			return null;
	}
}
console.log(
	kind("paste", {}),
	kind("keypress", { char: "a" }),
	kind("compositionend", { data: "d" }),
	kind("other", {}),
	unknown("paste", "paste"),
	unknown("x", "x"),
	unknown("y", "x")
);

```
