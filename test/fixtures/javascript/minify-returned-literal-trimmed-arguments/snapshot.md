## tokenizes: tokens

```
const[0,5] name[6,26] =[27,28] ([29,30] name[30,35] )[35,36] =>[37,39] {[40,41] const[43,48] name[49,56] =[57,58] ([59,60] name[60,68] )[68,69] =>[70,72] name[73,78] </>/<=/>=[79,81] name[82,90] ;[90,91] if[93,95] ([96,97] name[97,104] ([104,105] num[105,106] )[106,107] )[107,108] return[109,115] num[116,118] ;[118,119] if[121,123] ([124,125] name[125,132] ([132,133] num[133,135] )[135,136] )[136,137] return[138,144] num[145,147] ;[147,148] if[150,152] ([153,154] name[154,161] ([161,162] num[162,165] )[165,166] )[166,167] return[168,174] num[175,177] ;[177,178] return[180,186] num[187,189] ;[189,190] }[191,192] ;[192,193] this[194,198] .[198,199] name[199,203] =[204,205] name[206,226] ([226,227] num[227,229] )[229,230] ;[230,231] name[232,239] .[239,240] name[240,243] ([243,244] this[244,248] .[248,249] name[249,253] )[253,254] ;[254,255] name[256,263] .[263,264] name[264,267] ([267,268] ([268,269] ([269,270] name[270,276] )[276,277] =>[278,280] num[281,282] )[282,283] ([283,284] name[284,291] .[291,292] name[292,295] ([295,296] string[296,306|297,305]="argument" )[306,307] )[307,308] )[308,309] ;[309,310] name[311,318] .[318,319] name[319,322] ([322,323] ([323,324] ([324,325] name[325,330] =[331,332] name[333,340] .[340,341] name[341,344] ([344,345] string[345,354|346,353]="default" )[354,355] )[355,356] =>[357,359] num[360,361] )[361,362] ([362,363] )[363,364] )[364,365] ;[365,366] name[367,374] .[374,375] name[375,378] ([378,379] ([379,380] ([380,381] ...[381,384] name[384,390] )[390,391] =>[392,394] name[395,401] .[401,402] name[402,408] )[408,409] ([409,410] ...[410,413] [[413,414] num[414,415] ,[415,416] num[417,418] ][418,419] )[419,420] )[420,421] ;[421,422] end=423
```

## parses: tree

```
Program[0,423] sourceType="module"
  body[0]: VariableDeclaration[0,193] kind="const"
    declarations: VariableDeclarator[6,192]
      id: Identifier[6,26] name="decideZoomByAccuracy"
      init: ArrowFunctionExpression[29,192]
        params: Identifier[30,35] name="range"
        body: BlockStatement[40,192]
          body[0]: VariableDeclaration[43,91] kind="const"
            declarations: VariableDeclarator[49,90]
              id: Identifier[49,56] name="isUnder"
              init: ArrowFunctionExpression[59,90] expression
                params: Identifier[60,68] name="accuracy"
                body: BinaryExpression[73,90] operator="<="
                  left: Identifier[73,78] name="range"
                  right: Identifier[82,90] name="accuracy"
          body[1]: IfStatement[93,119]
            test: CallExpression[97,107]
              callee: Identifier[97,104] name="isUnder"
              arguments: Literal[105,106] value=0 raw="0"
            consequent: ReturnStatement[109,119]
              argument: Literal[116,118] value=15 raw="15"
          body[2]: IfStatement[121,148]
            test: CallExpression[125,136]
              callee: Identifier[125,132] name="isUnder"
              arguments: Literal[133,135] value=50 raw="50"
            consequent: ReturnStatement[138,148]
              argument: Literal[145,147] value=15 raw="15"
          body[3]: IfStatement[150,178]
            test: CallExpression[154,166]
              callee: Identifier[154,161] name="isUnder"
              arguments: Literal[162,165] value=100 raw="100"
            consequent: ReturnStatement[168,178]
              argument: Literal[175,177] value=15 raw="15"
          body[4]: ReturnStatement[180,190]
            argument: Literal[187,189] value=11 raw="11"
  body[1]: ExpressionStatement[194,231]
    expression: AssignmentExpression[194,230] operator="="
      left: MemberExpression[194,203]
        object: ThisExpression[194,198]
        property: Identifier[199,203] name="zoom"
      right: CallExpression[206,230]
        callee: Identifier[206,226] name="decideZoomByAccuracy"
        arguments: Literal[227,229] value=75 raw="75"
  body[2]: ExpressionStatement[232,255]
    expression: CallExpression[232,254]
      callee: MemberExpression[232,243]
        object: Identifier[232,239] name="console"
        property: Identifier[240,243] name="log"
      arguments: MemberExpression[244,253]
        object: ThisExpression[244,248]
        property: Identifier[249,253] name="zoom"
  body[3]: ExpressionStatement[256,310]
    expression: CallExpression[256,309]
      callee: MemberExpression[256,267]
        object: Identifier[256,263] name="console"
        property: Identifier[264,267] name="log"
      arguments: CallExpression[268,308]
        callee: ArrowFunctionExpression[269,282] expression
          params: Identifier[270,276] name="unused"
          body: Literal[281,282] value=3 raw="3"
        arguments: CallExpression[284,307]
          callee: MemberExpression[284,295]
            object: Identifier[284,291] name="console"
            property: Identifier[292,295] name="log"
          arguments: Literal[296,306] value="argument" raw="\"argument\""
  body[4]: ExpressionStatement[311,366]
    expression: CallExpression[311,365]
      callee: MemberExpression[311,322]
        object: Identifier[311,318] name="console"
        property: Identifier[319,322] name="log"
      arguments: CallExpression[323,364]
        callee: ArrowFunctionExpression[324,361] expression
          params: AssignmentPattern[325,355]
            left: Identifier[325,330] name="value"
            right: CallExpression[333,355]
              callee: MemberExpression[333,344]
                object: Identifier[333,340] name="console"
                property: Identifier[341,344] name="log"
              arguments: Literal[345,354] value="default" raw="\"default\""
          body: Literal[360,361] value=4 raw="4"
  body[5]: ExpressionStatement[367,422]
    expression: CallExpression[367,421]
      callee: MemberExpression[367,378]
        object: Identifier[367,374] name="console"
        property: Identifier[375,378] name="log"
      arguments: CallExpression[379,420]
        callee: ArrowFunctionExpression[380,408] expression
          params: RestElement[381,390]
            argument: Identifier[384,390] name="values"
          body: MemberExpression[395,408]
            object: Identifier[395,401] name="values"
            property: Identifier[402,408] name="length"
        arguments: SpreadElement[410,419]
          argument: ArrayExpression[413,419]
            elements[0]: Literal[414,415] value=1 raw="1"
            elements[1]: Literal[417,418] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const decideZoomByAccuracy =
  range => {
    const isUnder = accuracy => range <= accuracy;
    if (isUnder(0)) return 15;
    if (isUnder(50)) return 15;
    if (isUnder(100)) return 15;
    return 11;
  };
this.zoom = decideZoomByAccuracy(75);
console.log(this.zoom);
console.log((unused => 3)(console.log("argument")));
console.log(((value = console.log("default")) => 4)());
console.log(((...values) => values.length)(...[1, 2]));
```

## prints {"mode":"minify"}: code

```
const decideZoomByAccuracy=range=>{const isUnder=accuracy=>range<=accuracy;if(isUnder(0))return 15;if(isUnder(50))return 15;if(isUnder(100))return 15;return 11};this.zoom=decideZoomByAccuracy(75);console.log(this.zoom);console.log((unused=>3)(console.log("argument")));console.log(((value=console.log("default"))=>4)());console.log(((...values)=>values.length)(...[1,2]));
```

## prints {"mode":"minify","ecma":2020,"compress":{"toplevel":true},"mangle":false}: code

```
this.zoom=15,console.log(this.zoom),console.log((console.log(`argument`),3)),console.log(((value=console.log(`default`))=>4)()),console.log(((...values)=>values.length)(1,2));
```

## prints {"mode":"minify","ecma":2020,"compress":{"toplevel":true},"mangle":true}: code

```
this.zoom=15,console.log(this.zoom),console.log((console.log(`argument`),3)),console.log(((o=console.log(`default`))=>4)()),console.log(((...o)=>o.length)(1,2));
```

## prints {"mode":"copy"}: code

```
const decideZoomByAccuracy = (range) => {
	const isUnder = (accuracy) => range <= accuracy;
	if (isUnder(0)) return 15;
	if (isUnder(50)) return 15;
	if (isUnder(100)) return 15;
	return 11;
};
this.zoom = decideZoomByAccuracy(75);
console.log(this.zoom);
console.log(((unused) => 3)(console.log("argument")));
console.log(((value = console.log("default")) => 4)());
console.log(((...values) => values.length)(...[1, 2]));

```
