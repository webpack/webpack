## tokenizes: tokens

```
comment[0,74|2,74|0,2]// if[75,77] ([78,79] typeof[79,85] name[86,96] ==/!=/===/!==[97,100] string[101,109|102,108]="object" )[109,110] {[111,112] const[114,119] name[120,126] =[127,128] name[129,139] .[139,140] name[140,148] ([148,149] num[149,153] )[153,154] ;[154,155] const[157,162] name[163,167] =[168,169] new[170,173] name[174,184] .[184,185] name[185,190] ([190,191] )[191,192] ;[192,193] const[195,200] name[201,204] =[205,206] new[207,210] name[211,221] .[221,222] name[222,225] ([225,226] )[226,227] ;[227,228] const[230,235] name[236,246] =[247,248] name[249,259] .[259,260] name[260,264] .[264,265] name[265,270] ([270,271] num[271,272] )[272,273] ;[273,274] const[276,281] name[282,287] =[288,289] name[290,300] [[300,301] string[301,307|302,306]="Math" ][307,308] .[308,309] name[309,312] ([312,313] +/-[313,314] num[314,315] )[315,316] ;[316,317] comment[319,383|321,383|319,321]// const[385,390] name[391,399] =[400,401] name[402,412] .[412,413] name[413,417] .[417,418] name[418,422] ;[422,423] name[425,435] .[435,436] name[436,440] .[440,441] name[441,445] =[446,447] function[448,456] ([457,458] name[458,463] )[463,464] {[465,466] name[469,476] .[476,477] name[477,480] ([480,481] string[481,487|482,486]="sign" ,[487,488] name[489,494] )[494,495] ;[495,496] return[499,505] num[506,507] ;[507,508] }[510,511] ;[511,512] const[514,519] name[520,526] =[527,528] name[529,539] .[539,540] name[540,544] .[544,545] name[545,549] ([549,550] num[550,551] )[551,552] ;[552,553] name[555,565] .[565,566] name[566,570] .[570,571] name[571,575] =[576,577] name[578,586] ;[586,587] name[589,596] .[596,597] name[597,600] ([600,601] typeof[601,607] name[608,618] .[618,619] name[619,624] ,[624,625] name[626,630] .[630,631] name[631,635] ([635,636] +/-[636,637] num[637,638] )[638,639] )[639,640] ;[640,641] }[642,643] name[644,651] .[651,652] name[652,655] ([655,656] string[656,662|657,661]="done" )[662,663] ;[663,664] comment[665,734|667,734|665,667]// var[735,738] name[739,745] =[746,747] function[748,756] ([757,758] name[758,763] )[763,764] {[765,766] name[768,775] .[775,776] name[776,779] ([779,780] string[780,788|781,787]="escape" ,[788,789] name[790,795] )[795,796] ;[796,797] return[799,805] name[806,811] ;[811,812] }[813,814] ;[814,815] name[816,824] =[825,826] function[827,835] ([836,837] name[837,842] )[842,843] {[844,845] name[847,854] .[854,855] name[855,858] ([858,859] string[859,869|860,868]="unescape" ,[869,870] name[871,876] )[876,877] ;[877,878] return[880,886] name[887,892] ;[892,893] }[894,895] ;[895,896] if[897,899] ([900,901] typeof[901,907] name[908,918] ==/!=/===/!==[919,922] string[923,931|924,930]="object" )[931,932] {[933,934] const[936,941] name[942,949] =[950,951] name[952,962] .[962,963] name[963,969] ([969,970] num[970,971] )[971,972] ;[972,973] const[975,980] name[981,990] =[991,992] name[993,1003] .[1003,1004] name[1004,1012] ([1012,1013] num[1013,1014] )[1014,1015] ;[1015,1016] }[1017,1018] end=1019
```

## parses: tree

```
Program[0,1019] sourceType="module"
  body[0]: IfStatement[75,643]
    test: BinaryExpression[79,109] operator="==="
      left: UnaryExpression[79,96] prefix operator="typeof"
        argument: Identifier[86,96] name="globalThis"
      right: Literal[101,109] value="object" raw="\"object\""
    consequent: BlockStatement[111,643]
      body[0]: VariableDeclaration[114,155] kind="const"
        declarations: VariableDeclarator[120,154]
          id: Identifier[120,126] name="finite"
          init: CallExpression[129,154]
            callee: MemberExpression[129,148]
              object: Identifier[129,139] name="globalThis"
              property: Identifier[140,148] name="isFinite"
            arguments: Literal[149,153] value=1234 raw="1234"
      body[1]: VariableDeclaration[157,193] kind="const"
        declarations: VariableDeclarator[163,192]
          id: Identifier[163,167] name="list"
          init: NewExpression[170,192]
            callee: MemberExpression[174,190]
              object: Identifier[174,184] name="globalThis"
              property: Identifier[185,190] name="Array"
      body[2]: VariableDeclaration[195,228] kind="const"
        declarations: VariableDeclarator[201,227]
          id: Identifier[201,204] name="map"
          init: NewExpression[207,227]
            callee: MemberExpression[211,225]
              object: Identifier[211,221] name="globalThis"
              property: Identifier[222,225] name="Map"
      body[3]: VariableDeclaration[230,274] kind="const"
        declarations: VariableDeclarator[236,273]
          id: Identifier[236,246] name="hyperbolic"
          init: CallExpression[249,273]
            callee: MemberExpression[249,270]
              object: MemberExpression[249,264]
                object: Identifier[249,259] name="globalThis"
                property: Identifier[260,264] name="Math"
              property: Identifier[265,270] name="acosh"
            arguments: Literal[271,272] value=1 raw="1"
      body[4]: VariableDeclaration[276,317] kind="const"
        declarations: VariableDeclarator[282,316]
          id: Identifier[282,287] name="keyed"
          init: CallExpression[290,316]
            callee: MemberExpression[290,312]
              object: MemberExpression[290,308] computed
                object: Identifier[290,300] name="globalThis"
                property: Literal[301,307] value="Math" raw="\"Math\""
              property: Identifier[309,312] name="abs"
            arguments: UnaryExpression[313,315] prefix operator="-"
              argument: Literal[314,315] value=1 raw="1"
      body[5]: VariableDeclaration[385,423] kind="const"
        declarations: VariableDeclarator[391,422]
          id: Identifier[391,399] name="replaced"
          init: MemberExpression[402,422]
            object: MemberExpression[402,417]
              object: Identifier[402,412] name="globalThis"
              property: Identifier[413,417] name="Math"
            property: Identifier[418,422] name="sign"
      body[6]: ExpressionStatement[425,512]
        expression: AssignmentExpression[425,511] operator="="
          left: MemberExpression[425,445]
            object: MemberExpression[425,440]
              object: Identifier[425,435] name="globalThis"
              property: Identifier[436,440] name="Math"
            property: Identifier[441,445] name="sign"
          right: FunctionExpression[448,511]
            params: Identifier[458,463] name="value"
            body: BlockStatement[465,511]
              body[0]: ExpressionStatement[469,496]
                expression: CallExpression[469,495]
                  callee: MemberExpression[469,480]
                    object: Identifier[469,476] name="console"
                    property: Identifier[477,480] name="log"
                  arguments[0]: Literal[481,487] value="sign" raw="\"sign\""
                  arguments[1]: Identifier[489,494] name="value"
              body[1]: ReturnStatement[499,508]
                argument: Literal[506,507] value=1 raw="1"
      body[7]: VariableDeclaration[514,553] kind="const"
        declarations: VariableDeclarator[520,552]
          id: Identifier[520,526] name="signed"
          init: CallExpression[529,552]
            callee: MemberExpression[529,549]
              object: MemberExpression[529,544]
                object: Identifier[529,539] name="globalThis"
                property: Identifier[540,544] name="Math"
              property: Identifier[545,549] name="sign"
            arguments: Literal[550,551] value=2 raw="2"
      body[8]: ExpressionStatement[555,587]
        expression: AssignmentExpression[555,586] operator="="
          left: MemberExpression[555,575]
            object: MemberExpression[555,570]
              object: Identifier[555,565] name="globalThis"
              property: Identifier[566,570] name="Math"
            property: Identifier[571,575] name="sign"
          right: Identifier[578,586] name="replaced"
      body[9]: ExpressionStatement[589,641]
        expression: CallExpression[589,640]
          callee: MemberExpression[589,600]
            object: Identifier[589,596] name="console"
            property: Identifier[597,600] name="log"
          arguments[0]: UnaryExpression[601,624] prefix operator="typeof"
            argument: MemberExpression[608,624]
              object: Identifier[608,618] name="globalThis"
              property: Identifier[619,624] name="isNaN"
          arguments[1]: CallExpression[626,639]
            callee: MemberExpression[626,635]
              object: Identifier[626,630] name="Math"
              property: Identifier[631,635] name="sign"
            arguments: UnaryExpression[636,638] prefix operator="-"
              argument: Literal[637,638] value=3 raw="3"
  body[1]: ExpressionStatement[644,664]
    expression: CallExpression[644,663]
      callee: MemberExpression[644,655]
        object: Identifier[644,651] name="console"
        property: Identifier[652,655] name="log"
      arguments: Literal[656,662] value="done" raw="\"done\""
  body[2]: VariableDeclaration[735,815] kind="var"
    declarations: VariableDeclarator[739,814]
      id: Identifier[739,745] name="escape"
      init: FunctionExpression[748,814]
        params: Identifier[758,763] name="value"
        body: BlockStatement[765,814]
          body[0]: ExpressionStatement[768,797]
            expression: CallExpression[768,796]
              callee: MemberExpression[768,779]
                object: Identifier[768,775] name="console"
                property: Identifier[776,779] name="log"
              arguments[0]: Literal[780,788] value="escape" raw="\"escape\""
              arguments[1]: Identifier[790,795] name="value"
          body[1]: ReturnStatement[799,812]
            argument: Identifier[806,811] name="value"
  body[3]: ExpressionStatement[816,896]
    expression: AssignmentExpression[816,895] operator="="
      left: Identifier[816,824] name="unescape"
      right: FunctionExpression[827,895]
        params: Identifier[837,842] name="value"
        body: BlockStatement[844,895]
          body[0]: ExpressionStatement[847,878]
            expression: CallExpression[847,877]
              callee: MemberExpression[847,858]
                object: Identifier[847,854] name="console"
                property: Identifier[855,858] name="log"
              arguments[0]: Literal[859,869] value="unescape" raw="\"unescape\""
              arguments[1]: Identifier[871,876] name="value"
          body[1]: ReturnStatement[880,893]
            argument: Identifier[887,892] name="value"
  body[4]: IfStatement[897,1018]
    test: BinaryExpression[901,931] operator="==="
      left: UnaryExpression[901,918] prefix operator="typeof"
        argument: Identifier[908,918] name="globalThis"
      right: Literal[923,931] value="object" raw="\"object\""
    consequent: BlockStatement[933,1018]
      body[0]: VariableDeclaration[936,973] kind="const"
        declarations: VariableDeclarator[942,972]
          id: Identifier[942,949] name="escaped"
          init: CallExpression[952,972]
            callee: MemberExpression[952,969]
              object: Identifier[952,962] name="globalThis"
              property: Identifier[963,969] name="escape"
            arguments: Literal[970,971] value=1 raw="1"
      body[1]: VariableDeclaration[975,1016] kind="const"
        declarations: VariableDeclarator[981,1015]
          id: Identifier[981,990] name="unescaped"
          init: CallExpression[993,1015]
            callee: MemberExpression[993,1012]
              object: Identifier[993,1003] name="globalThis"
              property: Identifier[1004,1012] name="unescape"
            arguments: Literal[1013,1014] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
if (typeof globalThis === "object") {
  const finite = globalThis.isFinite(1234);
  const list = new globalThis.Array;
  const map = new globalThis.Map;
  const hyperbolic = globalThis.Math.acosh(1);
  const keyed = globalThis["Math"].abs(-1);
  const replaced = globalThis.Math.sign;
  globalThis.Math.sign =
    function(value) {
      console.log("sign", value);
      return 1;
    };
  const signed = globalThis.Math.sign(2);
  globalThis.Math.sign = replaced;
  console.log(typeof globalThis.isNaN, Math.sign(-3));
}
console.log("done");
var escape =
  function(value) {
    console.log("escape", value);
    return value;
  };
unescape =
  function(value) {
    console.log("unescape", value);
    return value;
  };
if (typeof globalThis === "object") {
  const escaped = globalThis.escape(1);
  const unescaped = globalThis.unescape(2);
}
```

## prints {"mode":"minify"}: code

```
if(typeof globalThis==="object"){const finite=globalThis.isFinite(1234);const list=new globalThis.Array;const map=new globalThis.Map;const hyperbolic=globalThis.Math.acosh(1);const keyed=globalThis["Math"].abs(-1);const replaced=globalThis.Math.sign;globalThis.Math.sign=function(value){console.log("sign",value);return 1};const signed=globalThis.Math.sign(2);globalThis.Math.sign=replaced;console.log(typeof globalThis.isNaN,Math.sign(-3))}console.log("done");var escape=function(value){console.log("escape",value);return value};unescape=function(value){console.log("unescape",value);return value};if(typeof globalThis==="object"){const escaped=globalThis.escape(1);const unescaped=globalThis.unescape(2)}
```

## prints {"mode":"minify","compress":{"builtinsEcma":2020},"mangle":false}: code

```
if("object"==typeof globalThis){let replaced=globalThis.Math.sign;globalThis.Math.sign=function(value){return console.log("sign",value),1},globalThis.Math.sign(2),globalThis.Math.sign=replaced,console.log(typeof globalThis.isNaN,Math.sign(-3))}console.log("done");var escape=function(value){return console.log("escape",value),value};unescape=function(value){return console.log("unescape",value),value};if("object"==typeof globalThis)globalThis.escape(1),globalThis.unescape(2);
```

## prints {"mode":"minify","compress":{"builtinsEcma":2020}}: code

```
if("object"==typeof globalThis){let e=globalThis.Math.sign;globalThis.Math.sign=function(e){return console.log("sign",e),1},globalThis.Math.sign(2),globalThis.Math.sign=e,console.log(typeof globalThis.isNaN,Math.sign(-3))}console.log("done");var escape=function(e){return console.log("escape",e),e};unescape=function(e){return console.log("unescape",e),e};if("object"==typeof globalThis)globalThis.escape(1),globalThis.unescape(2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
if("object"==typeof globalThis){globalThis.isFinite(1234),new globalThis.Array,new globalThis.Map,globalThis.Math.acosh(1),globalThis.Math.abs(-1);let replaced=globalThis.Math.sign;globalThis.Math.sign=function(value){return console.log("sign",value),1},globalThis.Math.sign(2),globalThis.Math.sign=replaced,console.log(typeof globalThis.isNaN,Math.sign(-3))}console.log("done");var escape=function(value){return console.log("escape",value),value};unescape=function(value){return console.log("unescape",value),value};if("object"==typeof globalThis)globalThis.escape(1),globalThis.unescape(2);
```

## prints {"mode":"copy"}: code

```
// A built-in read off `globalThis` is the built-in: its unread call goes.
if (typeof globalThis === "object") {
	const finite = globalThis.isFinite(1234);
	const list = new globalThis.Array();
	const map = new globalThis.Map();
	const hyperbolic = globalThis.Math.acosh(1);
	const keyed = globalThis["Math"].abs(-1);
	// What is no built-in, or one the program replaces, still runs.
	const replaced = globalThis.Math.sign;
	globalThis.Math.sign = function (value) {
		console.log("sign", value);
		return 1;
	};
	const signed = globalThis.Math.sign(2);
	globalThis.Math.sign = replaced;
	console.log(typeof globalThis.isNaN, Math.sign(-3));
}
console.log("done");
// A global the script declares or sets is its own, not the built-in.
var escape = function (value) {
	console.log("escape", value);
	return value;
};
unescape = function (value) {
	console.log("unescape", value);
	return value;
};
if (typeof globalThis === "object") {
	const escaped = globalThis.escape(1);
	const unescaped = globalThis.unescape(2);
}

```
