## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,52] )[52,53] ;[53,54] return[56,62] name[63,68] ;[68,69] }[70,71] function[72,80] name[81,86] ([86,87] name[87,91] )[91,92] {[93,94] if[96,98] ([99,100] !/~[100,101] name[101,105] )[105,106] {[107,108] name[111,115] ([115,116] string[116,123|117,122]="first" )[123,124] ;[124,125] name[128,132] ([132,133] string[133,141|134,140]="second" )[141,142] ;[142,143] }[145,146] }[147,148] function[149,157] name[158,166] ([166,167] name[167,171] ,[171,172] name[173,178] )[178,179] {[180,181] if[183,185] ([186,187] name[187,191] )[191,192] {[193,194] if[197,199] ([200,201] name[201,206] .[206,207] name[207,214] )[214,215] {[216,217] return[221,227] ;[227,228] }[231,232] name[235,238] name[239,245] =[246,247] num[248,249] ;[249,250] }[252,253] }[254,255] function[256,264] name[265,273] ([273,274] name[274,278] )[278,279] {[280,281] if[283,285] ([286,287] ([287,288] name[288,292] ([292,293] string[293,298|294,297]="ran" )[298,299] ,[299,300] name[301,305] )[305,306] )[306,307] name[308,312] ([312,313] string[313,322|314,321]="matched" )[322,323] ;[323,324] }[325,326] name[327,332] ([332,333] num[333,334] )[334,335] ;[335,336] name[337,342] ([342,343] num[343,344] )[344,345] ;[345,346] name[347,355] ([355,356] num[356,357] ,[357,358] {[359,360] name[362,365] name[366,373] ([373,374] )[374,375] {[376,377] name[380,383] .[383,384] name[384,388] ([388,389] string[389,398|390,397]="checked" )[398,399] ;[399,400] return[403,409] false[410,415] ;[415,416] }[418,419] }[420,421] )[421,422] ;[422,423] name[424,432] ([432,433] num[433,434] )[434,435] ;[435,436] name[437,445] ([445,446] num[446,447] )[447,448] ;[448,449] name[450,457] .[457,458] name[458,461] ([461,462] name[462,465] .[465,466] name[466,470] ([470,471] )[471,472] )[472,473] ;[473,474] end=475
```

## parses: tree

```
Program[0,475] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,71]
    id: Identifier[23,27] name="note"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,71]
      body[0]: ExpressionStatement[38,54]
        expression: CallExpression[38,53]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Identifier[47,52] name="value"
      body[1]: ReturnStatement[56,69]
        argument: Identifier[63,68] name="value"
  body[2]: FunctionDeclaration[72,148]
    id: Identifier[81,86] name="block"
    params: Identifier[87,91] name="flag"
    body: BlockStatement[93,148]
      body: IfStatement[96,146]
        test: UnaryExpression[100,105] prefix operator="!"
          argument: Identifier[101,105] name="flag"
        consequent: BlockStatement[107,146]
          body[0]: ExpressionStatement[111,125]
            expression: CallExpression[111,124]
              callee: Identifier[111,115] name="note"
              arguments: Literal[116,123] value="first" raw="\"first\""
          body[1]: ExpressionStatement[128,143]
            expression: CallExpression[128,142]
              callee: Identifier[128,132] name="note"
              arguments: Literal[133,141] value="second" raw="\"second\""
  body[3]: FunctionDeclaration[149,255]
    id: Identifier[158,166] name="testOnly"
    params[0]: Identifier[167,171] name="flag"
    params[1]: Identifier[173,178] name="other"
    body: BlockStatement[180,255]
      body: IfStatement[183,253]
        test: Identifier[187,191] name="flag"
        consequent: BlockStatement[193,253]
          body[0]: IfStatement[197,232]
            test: MemberExpression[201,214]
              object: Identifier[201,206] name="other"
              property: Identifier[207,214] name="checked"
            consequent: BlockStatement[216,232]
              body: ReturnStatement[221,228]
          body[1]: VariableDeclaration[235,250] kind="let"
            declarations: VariableDeclarator[239,249]
              id: Identifier[239,245] name="unused"
              init: Literal[248,249] value=3 raw="3"
  body[4]: FunctionDeclaration[256,326]
    id: Identifier[265,273] name="sequence"
    params: Identifier[274,278] name="flag"
    body: BlockStatement[280,326]
      body: IfStatement[283,324]
        test: SequenceExpression[288,305]
          expressions[0]: CallExpression[288,299]
            callee: Identifier[288,292] name="note"
            arguments: Literal[293,298] value="ran" raw="\"ran\""
          expressions[1]: Identifier[301,305] name="flag"
        consequent: ExpressionStatement[308,324]
          expression: CallExpression[308,323]
            callee: Identifier[308,312] name="note"
            arguments: Literal[313,322] value="matched" raw="\"matched\""
  body[5]: ExpressionStatement[327,336]
    expression: CallExpression[327,335]
      callee: Identifier[327,332] name="block"
      arguments: Literal[333,334] value=0 raw="0"
  body[6]: ExpressionStatement[337,346]
    expression: CallExpression[337,345]
      callee: Identifier[337,342] name="block"
      arguments: Literal[343,344] value=1 raw="1"
  body[7]: ExpressionStatement[347,423]
    expression: CallExpression[347,422]
      callee: Identifier[347,355] name="testOnly"
      arguments[0]: Literal[356,357] value=1 raw="1"
      arguments[1]: ObjectExpression[359,421]
        properties: Property[362,419] kind="get"
          key: Identifier[366,373] name="checked"
          value: FunctionExpression[373,419]
            body: BlockStatement[376,419]
              body[0]: ExpressionStatement[380,400]
                expression: CallExpression[380,399]
                  callee: MemberExpression[380,388]
                    object: Identifier[380,383] name="log"
                    property: Identifier[384,388] name="push"
                  arguments: Literal[389,398] value="checked" raw="\"checked\""
              body[1]: ReturnStatement[403,416]
                argument: Literal[410,415] value=false raw="false"
  body[8]: ExpressionStatement[424,436]
    expression: CallExpression[424,435]
      callee: Identifier[424,432] name="sequence"
      arguments: Literal[433,434] value=0 raw="0"
  body[9]: ExpressionStatement[437,449]
    expression: CallExpression[437,448]
      callee: Identifier[437,445] name="sequence"
      arguments: Literal[446,447] value=1 raw="1"
  body[10]: ExpressionStatement[450,474]
    expression: CallExpression[450,473]
      callee: MemberExpression[450,461]
        object: Identifier[450,457] name="console"
        property: Identifier[458,461] name="log"
      arguments: CallExpression[462,472]
        callee: MemberExpression[462,470]
          object: Identifier[462,465] name="log"
          property: Identifier[466,470] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function note(value) {
  log.push(value);
  return value;
}
function block(flag) {
  if (!flag) {
    note("first");
    note("second");
  }
}
function testOnly(flag, other) {
  if (flag) {
    if (other.checked) {
      return;
    }
    let unused = 3;
  }
}
function sequence(flag) {
  if (note("ran"), flag) note("matched");
}
block(0);
block(1);
testOnly(
  1,
  {
    get checked() {
      log.push("checked");
      return false;
    }
  }
);
sequence(0);
sequence(1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(value);return value}function block(flag){if(!flag){note("first");note("second")}}function testOnly(flag,other){if(flag){if(other.checked){return}let unused=3}}function sequence(flag){if(note("ran"),flag)note("matched")}block(0);block(1);testOnly(1,{get checked(){log.push("checked");return false}});sequence(0);sequence(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function note(value){return log.push(value),value}function block(flag){flag||(note("first"),note("second"))}function testOnly(flag,other){flag&&other.checked}function sequence(flag){note("ran"),flag&&note("matched")}block(0),block(1),testOnly(1,{get checked(){log.push("checked");return!1}}),sequence(0),sequence(1),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function note(value){return log.push(value),value}function block(flag){flag||(note(`first`),note(`second`))}function testOnly(flag,other){flag&&other.checked}function sequence(flag){note(`ran`),flag&&note(`matched`)}block(0),block(1),testOnly(1,{get checked(){log.push(`checked`);return!1}}),sequence(0),sequence(1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function note(value) {
	log.push(value);
	return value;
}
function block(flag) {
	if (!flag) {
		note("first");
		note("second");
	}
}
function testOnly(flag, other) {
	if (flag) {
		if (other.checked) {
			return;
		}
		let unused = 3;
	}
}
function sequence(flag) {
	if ((note("ran"), flag)) note("matched");
}
block(0);
block(1);
testOnly(1, {
	get checked() {
		log.push("checked");
		return false;
	}
});
sequence(0);
sequence(1);
console.log(log.join());

```
