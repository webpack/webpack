## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,151|79,151|77,79]// comment[152,203|154,203|152,154]// var[204,207] name[208,211] =[212,213] [[214,215] ][215,216] ;[216,217] try[218,221] {[222,223] name[225,230] ([230,231] )[231,232] ;[232,233] }[234,235] catch[236,241] ([242,243] name[243,248] )[248,249] {[250,251] name[253,256] .[256,257] name[257,261] ([261,262] name[262,267] .[267,268] name[268,272] )[272,273] ;[273,274] }[275,276] name[277,280] name[281,286] =[287,288] function[289,297] ([298,299] )[299,300] {[301,302] name[304,307] .[307,308] name[308,312] ([312,313] string[313,320|314,319]="first" )[320,321] ;[321,322] }[323,324] ;[324,325] function[326,334] name[335,340] ([340,341] )[341,342] {[343,344] name[346,351] ([351,352] )[352,353] ;[353,354] }[355,356] name[357,362] ([362,363] )[363,364] ;[364,365] try[366,369] {[370,371] name[373,378] ([378,379] )[379,380] ;[380,381] }[382,383] catch[384,389] ([390,391] name[391,396] )[396,397] {[398,399] name[401,404] .[404,405] name[405,409] ([409,410] name[410,415] .[415,416] name[416,420] )[420,421] ;[421,422] }[423,424] const[425,430] name[431,437] =[438,439] ([440,441] )[441,442] =>[443,445] {[446,447] name[449,452] .[452,453] name[453,457] ([457,458] string[458,466|459,465]="second" )[466,467] ;[467,468] }[469,470] ;[470,471] function[472,480] name[481,486] ([486,487] )[487,488] {[489,490] name[492,498] ([498,499] )[499,500] ;[500,501] }[502,503] name[504,509] ([509,510] )[510,511] ;[511,512] function[513,521] name[522,528] ([528,529] name[529,532] )[532,533] {[534,535] switch[537,543] ([544,545] name[545,548] )[548,549] {[550,551] case[554,558] num[559,560] :[560,561] name[565,568] name[569,574] =[575,576] function[577,585] ([586,587] )[587,588] {[589,590] name[595,598] .[598,599] name[599,603] ([603,604] string[604,611|605,610]="third" )[611,612] ;[612,613] }[617,618] ;[618,619] function[623,631] name[632,638] ([638,639] )[639,640] {[641,642] name[647,652] ([652,653] )[653,654] ;[654,655] }[659,660] comment[663,679|665,679|663,665]// case[682,686] num[687,688] :[688,689] try[693,696] {[697,698] name[703,709] ([709,710] )[710,711] ;[711,712] }[716,717] catch[718,723] ([724,725] name[725,730] )[730,731] {[732,733] name[738,741] .[741,742] name[742,746] ([746,747] name[747,752] .[752,753] name[753,757] )[757,758] ;[758,759] }[763,764] }[766,767] }[768,769] name[770,776] ([776,777] num[777,778] )[778,779] ;[779,780] name[781,787] ([787,788] num[788,789] )[789,790] ;[790,791] comment[792,835|794,835|792,794]// const[836,841] name[842,848] =[849,850] function[851,859] ([860,861] )[861,862] {[863,864] name[866,869] .[869,870] name[870,874] ([874,875] string[875,883|876,882]="fourth" )[883,884] ;[884,885] }[886,887] ;[887,888] function[889,897] name[898,902] ([902,903] )[903,904] {[905,906] name[908,914] ([914,915] )[915,916] ;[916,917] }[918,919] name[920,924] ([924,925] )[925,926] ;[926,927] name[928,935] .[935,936] name[936,939] ([939,940] name[940,943] .[943,944] name[944,948] ([948,949] )[949,950] )[950,951] ;[951,952] end=953
```

## parses: tree

```
Program[0,953] sourceType="module"
  body[0]: VariableDeclaration[204,217] kind="var"
    declarations: VariableDeclarator[208,216]
      id: Identifier[208,211] name="log"
      init: ArrayExpression[214,216]
  body[1]: TryStatement[218,276]
    block: BlockStatement[222,235]
      body: ExpressionStatement[225,233]
        expression: CallExpression[225,232]
          callee: Identifier[225,230] name="early"
    handler: CatchClause[236,276]
      param: Identifier[243,248] name="error"
      body: BlockStatement[250,276]
        body: ExpressionStatement[253,274]
          expression: CallExpression[253,273]
            callee: MemberExpression[253,261]
              object: Identifier[253,256] name="log"
              property: Identifier[257,261] name="push"
            arguments: MemberExpression[262,272]
              object: Identifier[262,267] name="error"
              property: Identifier[268,272] name="name"
  body[2]: VariableDeclaration[277,325] kind="let"
    declarations: VariableDeclarator[281,324]
      id: Identifier[281,286] name="first"
      init: FunctionExpression[289,324]
        body: BlockStatement[301,324]
          body: ExpressionStatement[304,322]
            expression: CallExpression[304,321]
              callee: MemberExpression[304,312]
                object: Identifier[304,307] name="log"
                property: Identifier[308,312] name="push"
              arguments: Literal[313,320] value="first" raw="\"first\""
  body[3]: FunctionDeclaration[326,356]
    id: Identifier[335,340] name="early"
    body: BlockStatement[343,356]
      body: ExpressionStatement[346,354]
        expression: CallExpression[346,353]
          callee: Identifier[346,351] name="first"
  body[4]: ExpressionStatement[357,365]
    expression: CallExpression[357,364]
      callee: Identifier[357,362] name="early"
  body[5]: TryStatement[366,424]
    block: BlockStatement[370,383]
      body: ExpressionStatement[373,381]
        expression: CallExpression[373,380]
          callee: Identifier[373,378] name="arrow"
    handler: CatchClause[384,424]
      param: Identifier[391,396] name="error"
      body: BlockStatement[398,424]
        body: ExpressionStatement[401,422]
          expression: CallExpression[401,421]
            callee: MemberExpression[401,409]
              object: Identifier[401,404] name="log"
              property: Identifier[405,409] name="push"
            arguments: MemberExpression[410,420]
              object: Identifier[410,415] name="error"
              property: Identifier[416,420] name="name"
  body[6]: VariableDeclaration[425,471] kind="const"
    declarations: VariableDeclarator[431,470]
      id: Identifier[431,437] name="second"
      init: ArrowFunctionExpression[440,470]
        body: BlockStatement[446,470]
          body: ExpressionStatement[449,468]
            expression: CallExpression[449,467]
              callee: MemberExpression[449,457]
                object: Identifier[449,452] name="log"
                property: Identifier[453,457] name="push"
              arguments: Literal[458,466] value="second" raw="\"second\""
  body[7]: FunctionDeclaration[472,503]
    id: Identifier[481,486] name="arrow"
    body: BlockStatement[489,503]
      body: ExpressionStatement[492,501]
        expression: CallExpression[492,500]
          callee: Identifier[492,498] name="second"
  body[8]: ExpressionStatement[504,512]
    expression: CallExpression[504,511]
      callee: Identifier[504,509] name="arrow"
  body[9]: FunctionDeclaration[513,769]
    id: Identifier[522,528] name="chosen"
    params: Identifier[529,532] name="key"
    body: BlockStatement[534,769]
      body: SwitchStatement[537,767]
        discriminant: Identifier[545,548] name="key"
        cases[0]: SwitchCase[554,660]
          test: Literal[559,560] value=0 raw="0"
          consequent[0]: VariableDeclaration[565,619] kind="let"
            declarations: VariableDeclarator[569,618]
              id: Identifier[569,574] name="third"
              init: FunctionExpression[577,618]
                body: BlockStatement[589,618]
                  body: ExpressionStatement[595,613]
                    expression: CallExpression[595,612]
                      callee: MemberExpression[595,603]
                        object: Identifier[595,598] name="log"
                        property: Identifier[599,603] name="push"
                      arguments: Literal[604,611] value="third" raw="\"third\""
          consequent[1]: FunctionDeclaration[623,660]
            id: Identifier[632,638] name="inCase"
            body: BlockStatement[641,660]
              body: ExpressionStatement[647,655]
                expression: CallExpression[647,654]
                  callee: Identifier[647,652] name="third"
        cases[1]: SwitchCase[682,764]
          test: Literal[687,688] value=1 raw="1"
          consequent: TryStatement[693,764]
            block: BlockStatement[697,717]
              body: ExpressionStatement[703,712]
                expression: CallExpression[703,711]
                  callee: Identifier[703,709] name="inCase"
            handler: CatchClause[718,764]
              param: Identifier[725,730] name="error"
              body: BlockStatement[732,764]
                body: ExpressionStatement[738,759]
                  expression: CallExpression[738,758]
                    callee: MemberExpression[738,746]
                      object: Identifier[738,741] name="log"
                      property: Identifier[742,746] name="push"
                    arguments: MemberExpression[747,757]
                      object: Identifier[747,752] name="error"
                      property: Identifier[753,757] name="name"
  body[10]: ExpressionStatement[770,780]
    expression: CallExpression[770,779]
      callee: Identifier[770,776] name="chosen"
      arguments: Literal[777,778] value=1 raw="1"
  body[11]: ExpressionStatement[781,791]
    expression: CallExpression[781,790]
      callee: Identifier[781,787] name="chosen"
      arguments: Literal[788,789] value=0 raw="0"
  body[12]: VariableDeclaration[836,888] kind="const"
    declarations: VariableDeclarator[842,887]
      id: Identifier[842,848] name="fourth"
      init: FunctionExpression[851,887]
        body: BlockStatement[863,887]
          body: ExpressionStatement[866,885]
            expression: CallExpression[866,884]
              callee: MemberExpression[866,874]
                object: Identifier[866,869] name="log"
                property: Identifier[870,874] name="push"
              arguments: Literal[875,883] value="fourth" raw="\"fourth\""
  body[13]: FunctionDeclaration[889,919]
    id: Identifier[898,902] name="late"
    body: BlockStatement[905,919]
      body: ExpressionStatement[908,917]
        expression: CallExpression[908,916]
          callee: Identifier[908,914] name="fourth"
  body[14]: ExpressionStatement[920,927]
    expression: CallExpression[920,926]
      callee: Identifier[920,924] name="late"
  body[15]: ExpressionStatement[928,952]
    expression: CallExpression[928,951]
      callee: MemberExpression[928,939]
        object: Identifier[928,935] name="console"
        property: Identifier[936,939] name="log"
      arguments: CallExpression[940,950]
        callee: MemberExpression[940,948]
          object: Identifier[940,943] name="log"
          property: Identifier[944,948] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
try {
  early();
} catch (error) {
  log.push(error.name);
}
let first = function () {
  log.push("first");
};
function early() {
  first();
}
early();
try {
  arrow();
} catch (error) {
  log.push(error.name);
}
const second = () => {
  log.push("second");
};
function arrow() {
  second();
}
arrow();
function chosen(key) {
  switch (key) {
    case 0:
      let third = function () {
        log.push("third");
      };
      function inCase() {
        third();
      }
    case 1:
      try {
        inCase();
      } catch (error) {
        log.push(error.name);
      }
  }
}
chosen(1);
chosen(0);
const fourth = function () {
  log.push("fourth");
};
function late() {
  fourth();
}
late();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];try{early()}catch(error){log.push(error.name)}let first=function(){log.push("first")};function early(){first()}early();try{arrow()}catch(error){log.push(error.name)}const second=()=>{log.push("second")};function arrow(){second()}arrow();function chosen(key){switch(key){case 0:let third=function(){log.push("third")};function inCase(){third()}case 1:try{inCase()}catch(error){log.push(error.name)}}}chosen(1);chosen(0);const fourth=function(){log.push("fourth")};function late(){fourth()}late();console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];try{early()}catch(error){log.push(error.name)}let first=function(){log.push("first")};function early(){first()}early();try{arrow()}catch(error){log.push(error.name)}let second=()=>{log.push("second")};function arrow(){second()}arrow();function chosen(key){switch(key){case 0:let third=function(){log.push("third")};function inCase(){third()}case 1:try{inCase()}catch(error){log.push(error.name)}}}chosen(1),chosen(0),log.push("fourth"),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];try{early()}catch(error){log.push(error.name)}let first=function(){log.push("first")};function early(){first()}early();try{arrow()}catch(error){log.push(error.name)}const second=()=>{log.push("second")};function arrow(){second()}arrow();function chosen(key){switch(key){case 0:let third=function(){log.push("third")};function inCase(){third()}case 1:try{inCase()}catch(error){log.push(error.name)}}}chosen(1),chosen(0);const fourth=function(){log.push("fourth")};function late(){fourth()}late(),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var o=[];try{n()}catch(r){o.push(r.name)}let r=function(){o.push("first")};function n(){r()}n();try{e()}catch(r){o.push(r.name)}let t=()=>{o.push("second")};function e(){t()}e();function c(r){switch(r){case 0:let t=function(){o.push("third")};function n(){t()}case 1:try{n()}catch(e){o.push(e.name)}}}c(1),c(0),o.push("fourth"),console.log(o.join());
```

## prints {"mode":"copy"}: code

```
// A function a `let` or `const` holds, read once in a function declaration,
// moves there only where that declaration is called after the declarator:
// called before, the read throws in the dead zone.
var log = [];
try {
	early();
} catch (error) {
	log.push(error.name);
}
let first = function () {
	log.push("first");
};
function early() {
	first();
}
early();
try {
	arrow();
} catch (error) {
	log.push(error.name);
}
const second = () => {
	log.push("second");
};
function arrow() {
	second();
}
arrow();
function chosen(key) {
	switch (key) {
		case 0:
			let third = function () {
				log.push("third");
			};
			function inCase() {
				third();
			}
		// falls through
		case 1:
			try {
				inCase();
			} catch (error) {
				log.push(error.name);
			}
	}
}
chosen(1);
chosen(0);
// Moved: called only after the declarator.
const fourth = function () {
	log.push("fourth");
};
function late() {
	fourth();
}
late();
console.log(log.join());

```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"module":false,"sourceType":"module"}: code

```
var log=[];try{early()}catch(error){log.push(error.name)}let first=function(){log.push("first")};function early(){first()}early();try{arrow()}catch(error){log.push(error.name)}let second=()=>{log.push("second")};function arrow(){second()}arrow();function chosen(key){switch(key){case 0:let third=function(){log.push("third")};function inCase(){third()}case 1:try{inCase()}catch(error){log.push(error.name)}}}chosen(1);chosen(0);log.push("fourth");console.log(log.join());
```
