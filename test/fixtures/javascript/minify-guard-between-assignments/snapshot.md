## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] ,[22,23] name[24,28] ,[28,29] name[30,36] )[36,37] {[38,39] var[41,44] name[45,51] ,[51,52] name[53,60] ;[60,61] if[63,65] ([66,67] name[67,73] )[73,74] name[75,81] =[82,83] name[84,90] .[90,91] name[91,97] ;[97,98] else[100,104] {[105,106] name[109,116] =[117,118] name[119,125] .[125,126] name[126,131] ;[131,132] if[135,137] ([138,139] !/~[139,140] name[140,144] ([144,145] )[145,146] )[146,147] name[148,155] =[156,157] name[158,164] .[164,165] name[165,173] ;[173,174] name[177,183] =[184,185] name[186,193] +/-[194,195] num[196,197] ;[197,198] }[200,201] return[203,209] name[210,216] ;[216,217] }[218,219] const[220,225] name[226,232] =[233,234] {[235,236] name[238,241] name[242,248] ([248,249] )[249,250] {[251,252] name[253,260] .[260,261] name[261,264] ([264,265] string[265,273|266,272]="direct" )[273,274] ;[274,275] return[276,282] num[283,284] ;[284,285] }[286,287] ,[287,288] name[290,293] name[294,299] ([299,300] )[300,301] {[302,303] name[304,311] .[311,312] name[312,315] ([315,316] string[316,323|317,322]="other" )[323,324] ;[324,325] return[326,332] num[333,334] ;[334,335] }[336,337] ,[337,338] name[340,343] name[344,352] ([352,353] )[353,354] {[355,356] name[357,364] .[364,365] name[365,368] ([368,369] string[369,379|370,378]="fallback" )[379,380] ;[380,381] return[382,388] num[389,390] ;[390,391] }[392,393] }[394,395] ;[395,396] for[397,400] ([401,402] const[402,407] name[408,414] name[415,417] [[418,419] true[419,423] ,[423,424] false[425,430] ][430,431] )[431,432] {[433,434] for[436,439] ([440,441] const[441,446] name[447,451] name[452,454] [[455,456] true[456,460] ,[460,461] false[462,467] ][467,468] )[468,469] {[470,471] name[474,481] .[481,482] name[482,485] ([485,486] name[486,492] ([492,493] name[493,499] ,[499,500] ([501,502] )[502,503] =>[504,506] name[507,511] ,[511,512] name[513,519] )[519,520] )[520,521] ;[521,522] }[524,525] }[526,527] end=528
```

## parses: tree

```
Program[0,528] sourceType="module"
  body[0]: FunctionDeclaration[0,219]
    id: Identifier[9,15] name="choose"
    params[0]: Identifier[16,22] name="direct"
    params[1]: Identifier[24,28] name="skip"
    params[2]: Identifier[30,36] name="source"
    body: BlockStatement[38,219]
      body[0]: VariableDeclaration[41,61] kind="var"
        declarations[0]: VariableDeclarator[45,51]
          id: Identifier[45,51] name="result"
        declarations[1]: VariableDeclarator[53,60]
          id: Identifier[53,60] name="current"
      body[1]: IfStatement[63,201]
        test: Identifier[67,73] name="direct"
        consequent: ExpressionStatement[75,98]
          expression: AssignmentExpression[75,97] operator="="
            left: Identifier[75,81] name="result"
            right: MemberExpression[84,97]
              object: Identifier[84,90] name="source"
              property: Identifier[91,97] name="direct"
        alternate: BlockStatement[105,201]
          body[0]: ExpressionStatement[109,132]
            expression: AssignmentExpression[109,131] operator="="
              left: Identifier[109,116] name="current"
              right: MemberExpression[119,131]
                object: Identifier[119,125] name="source"
                property: Identifier[126,131] name="other"
          body[1]: IfStatement[135,174]
            test: UnaryExpression[139,146] prefix operator="!"
              argument: CallExpression[140,146]
                callee: Identifier[140,144] name="skip"
            consequent: ExpressionStatement[148,174]
              expression: AssignmentExpression[148,173] operator="="
                left: Identifier[148,155] name="current"
                right: MemberExpression[158,173]
                  object: Identifier[158,164] name="source"
                  property: Identifier[165,173] name="fallback"
          body[2]: ExpressionStatement[177,198]
            expression: AssignmentExpression[177,197] operator="="
              left: Identifier[177,183] name="result"
              right: BinaryExpression[186,197] operator="+"
                left: Identifier[186,193] name="current"
                right: Literal[196,197] value=1 raw="1"
      body[2]: ReturnStatement[203,217]
        argument: Identifier[210,216] name="result"
  body[1]: VariableDeclaration[220,396] kind="const"
    declarations: VariableDeclarator[226,395]
      id: Identifier[226,232] name="source"
      init: ObjectExpression[235,395]
        properties[0]: Property[238,287] kind="get"
          key: Identifier[242,248] name="direct"
          value: FunctionExpression[248,287]
            body: BlockStatement[251,287]
              body[0]: ExpressionStatement[253,275]
                expression: CallExpression[253,274]
                  callee: MemberExpression[253,264]
                    object: Identifier[253,260] name="console"
                    property: Identifier[261,264] name="log"
                  arguments: Literal[265,273] value="direct" raw="\"direct\""
              body[1]: ReturnStatement[276,285]
                argument: Literal[283,284] value=1 raw="1"
        properties[1]: Property[290,337] kind="get"
          key: Identifier[294,299] name="other"
          value: FunctionExpression[299,337]
            body: BlockStatement[302,337]
              body[0]: ExpressionStatement[304,325]
                expression: CallExpression[304,324]
                  callee: MemberExpression[304,315]
                    object: Identifier[304,311] name="console"
                    property: Identifier[312,315] name="log"
                  arguments: Literal[316,323] value="other" raw="\"other\""
              body[1]: ReturnStatement[326,335]
                argument: Literal[333,334] value=2 raw="2"
        properties[2]: Property[340,393] kind="get"
          key: Identifier[344,352] name="fallback"
          value: FunctionExpression[352,393]
            body: BlockStatement[355,393]
              body[0]: ExpressionStatement[357,381]
                expression: CallExpression[357,380]
                  callee: MemberExpression[357,368]
                    object: Identifier[357,364] name="console"
                    property: Identifier[365,368] name="log"
                  arguments: Literal[369,379] value="fallback" raw="\"fallback\""
              body[1]: ReturnStatement[382,391]
                argument: Literal[389,390] value=3 raw="3"
  body[2]: ForOfStatement[397,527]
    left: VariableDeclaration[402,414] kind="const"
      declarations: VariableDeclarator[408,414]
        id: Identifier[408,414] name="direct"
    right: ArrayExpression[418,431]
      elements[0]: Literal[419,423] value=true raw="true"
      elements[1]: Literal[425,430] value=false raw="false"
    body: BlockStatement[433,527]
      body: ForOfStatement[436,525]
        left: VariableDeclaration[441,451] kind="const"
          declarations: VariableDeclarator[447,451]
            id: Identifier[447,451] name="skip"
        right: ArrayExpression[455,468]
          elements[0]: Literal[456,460] value=true raw="true"
          elements[1]: Literal[462,467] value=false raw="false"
        body: BlockStatement[470,525]
          body: ExpressionStatement[474,522]
            expression: CallExpression[474,521]
              callee: MemberExpression[474,485]
                object: Identifier[474,481] name="console"
                property: Identifier[482,485] name="log"
              arguments: CallExpression[486,520]
                callee: Identifier[486,492] name="choose"
                arguments[0]: Identifier[493,499] name="direct"
                arguments[1]: ArrowFunctionExpression[501,511] expression
                  body: Identifier[507,511] name="skip"
                arguments[2]: Identifier[513,519] name="source"
```

## prints {"mode":"beautify"}: code

```
function choose(direct, skip, source) {
  var result, current;
  if (direct) result = source.direct; else {
    current = source.other;
    if (!skip()) current = source.fallback;
    result = current + 1;
  }
  return result;
}
const source =
  {
    get direct() {
      console.log("direct");
      return 1;
    },
    get other() {
      console.log("other");
      return 2;
    },
    get fallback() {
      console.log("fallback");
      return 3;
    }
  };
for (const direct of [true, false]) {
  for (const skip of [true, false]) {
    console.log(choose(direct, () => skip, source));
  }
}
```

## prints {"mode":"minify"}: code

```
function choose(direct,skip,source){var result,current;if(direct)result=source.direct;else{current=source.other;if(!skip())current=source.fallback;result=current+1}return result}const source={get direct(){console.log("direct");return 1},get other(){console.log("other");return 2},get fallback(){console.log("fallback");return 3}};for(const direct of[true,false]){for(const skip of[true,false]){console.log(choose(direct,()=>skip,source))}}
```

## prints {"mode":"minify","compress":{"passes":2},"module":true,"mangle":false}: code

```
function choose(direct,skip,source){var result,current;return direct?result=source.direct:(current=source.other,skip()||(current=source.fallback),result=current+1),result}let source={get direct(){return console.log("direct"),1},get other(){return console.log("other"),2},get fallback(){return console.log("fallback"),3}};for(let direct of[!0,!1])for(let skip of[!0,!1])console.log(choose(direct,()=>skip,source));
```

## prints {"mode":"copy"}: code

```
function choose(direct, skip, source) {
	var result, current;
	if (direct) result = source.direct;
	else {
		current = source.other;
		if (!skip()) current = source.fallback;
		result = current + 1;
	}
	return result;
}
const source = {
	get direct() { console.log("direct"); return 1; },
	get other() { console.log("other"); return 2; },
	get fallback() { console.log("fallback"); return 3; }
};
for (const direct of [true, false]) {
	for (const skip of [true, false]) {
		console.log(choose(direct, () => skip, source));
	}
}

```
