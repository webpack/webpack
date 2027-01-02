## tokenizes: tokens

```
name[0,7] .[7,8] name[8,15] =[16,17] {[18,19] name[21,28] ([28,29] )[29,30] {[31,32] name[35,42] .[42,43] name[43,46] ([46,47] string[47,56|48,55]="convert" )[56,57] ;[57,58] return[61,67] num[68,69] ;[69,70] }[72,73] }[74,75] ;[75,76] num[77,78] </>/<=/>=[79,80] name[81,88] .[88,89] name[89,96] ;[96,97] name[98,105] .[105,106] name[106,113] </>/<=/>=[114,116] num[117,118] ;[118,119] num[120,121] </>/<=/>=[122,123] name[124,131] .[131,132] name[132,139] ;[139,140] name[141,148] .[148,149] name[149,156] </>/<=/>=[157,159] num[160,161] ;[161,162] name[163,170] .[170,171] name[171,179] =[180,181] function[182,190] ([191,192] )[192,193] {[194,195] name[197,200] name[201,202] =[203,204] num[205,206] ;[206,207] name[209,210] _=[211,213] num[214,215] ;[215,216] name[218,221] name[222,223] =[224,225] name[226,227] ;[227,228] name[230,231] </>/<=/>=[232,233] name[234,241] .[241,242] name[242,249] ;[249,250] return[252,258] num[259,260] ;[260,261] }[262,263] ;[263,264] name[265,272] .[272,273] name[273,276] ([276,277] name[277,284] .[284,285] name[285,293] ([293,294] )[294,295] )[295,296] ;[296,297] name[298,305] .[305,306] name[306,313] ==/!=/===/!==[314,316] num[317,318] ;[318,319] name[320,327] .[327,328] name[328,335] ==/!=/===/!==[336,338] num[339,340] ;[340,341] name[342,349] .[349,350] name[350,357] ==/!=/===/!==[358,360] null[361,365] ;[365,366] name[367,374] .[374,375] name[375,382] ==/!=/===/!==[383,385] name[386,395] ;[395,396] name[397,404] .[404,405] name[405,412] ==/!=/===/!==[413,416] num[417,418] ;[418,419] name[420,427] .[427,428] name[428,435] ==/!=/===/!==[436,439] num[440,441] ;[441,442] name[443,450] .[450,451] name[451,454] ([454,455] string[455,461|456,460]="done" )[461,462] ;[462,463] end=464
```

## parses: tree

```
Program[0,464] sourceType="module"
  body[0]: ExpressionStatement[0,76]
    expression: AssignmentExpression[0,75] operator="="
      left: MemberExpression[0,15]
        object: Identifier[0,7] name="console"
        property: Identifier[8,15] name="operand"
      right: ObjectExpression[18,75]
        properties: Property[21,73] method kind="init"
          key: Identifier[21,28] name="valueOf"
          value: FunctionExpression[28,73]
            body: BlockStatement[31,73]
              body[0]: ExpressionStatement[35,58]
                expression: CallExpression[35,57]
                  callee: MemberExpression[35,46]
                    object: Identifier[35,42] name="console"
                    property: Identifier[43,46] name="log"
                  arguments: Literal[47,56] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[61,70]
                argument: Literal[68,69] value=2 raw="2"
  body[1]: ExpressionStatement[77,97]
    expression: BinaryExpression[77,96] operator="<"
      left: Literal[77,78] value=1 raw="1"
      right: MemberExpression[81,96]
        object: Identifier[81,88] name="console"
        property: Identifier[89,96] name="operand"
  body[2]: ExpressionStatement[98,119]
    expression: BinaryExpression[98,118] operator="<="
      left: MemberExpression[98,113]
        object: Identifier[98,105] name="console"
        property: Identifier[106,113] name="operand"
      right: Literal[117,118] value=3 raw="3"
  body[3]: ExpressionStatement[120,140]
    expression: BinaryExpression[120,139] operator=">"
      left: Literal[120,121] value=1 raw="1"
      right: MemberExpression[124,139]
        object: Identifier[124,131] name="console"
        property: Identifier[132,139] name="operand"
  body[4]: ExpressionStatement[141,162]
    expression: BinaryExpression[141,161] operator=">="
      left: MemberExpression[141,156]
        object: Identifier[141,148] name="console"
        property: Identifier[149,156] name="operand"
      right: Literal[160,161] value=3 raw="3"
  body[5]: ExpressionStatement[163,264]
    expression: AssignmentExpression[163,263] operator="="
      left: MemberExpression[163,179]
        object: Identifier[163,170] name="console"
        property: Identifier[171,179] name="relation"
      right: FunctionExpression[182,263]
        body: BlockStatement[194,263]
          body[0]: VariableDeclaration[197,207] kind="let"
            declarations: VariableDeclarator[201,206]
              id: Identifier[201,202] name="c"
              init: Literal[205,206] value=0 raw="0"
          body[1]: ExpressionStatement[209,216]
            expression: AssignmentExpression[209,215] operator="+="
              left: Identifier[209,210] name="c"
              right: Literal[214,215] value=1 raw="1"
          body[2]: VariableDeclaration[218,228] kind="let"
            declarations: VariableDeclarator[222,227]
              id: Identifier[222,223] name="b"
              init: Identifier[226,227] name="c"
          body[3]: ExpressionStatement[230,250]
            expression: BinaryExpression[230,249] operator="<"
              left: Identifier[230,231] name="b"
              right: MemberExpression[234,249]
                object: Identifier[234,241] name="console"
                property: Identifier[242,249] name="operand"
          body[4]: ReturnStatement[252,261]
            argument: Literal[259,260] value=1 raw="1"
  body[6]: ExpressionStatement[265,297]
    expression: CallExpression[265,296]
      callee: MemberExpression[265,276]
        object: Identifier[265,272] name="console"
        property: Identifier[273,276] name="log"
      arguments: CallExpression[277,295]
        callee: MemberExpression[277,293]
          object: Identifier[277,284] name="console"
          property: Identifier[285,293] name="relation"
  body[7]: ExpressionStatement[298,319]
    expression: BinaryExpression[298,318] operator="=="
      left: MemberExpression[298,313]
        object: Identifier[298,305] name="console"
        property: Identifier[306,313] name="operand"
      right: Literal[317,318] value=2 raw="2"
  body[8]: ExpressionStatement[320,341]
    expression: BinaryExpression[320,340] operator="!="
      left: MemberExpression[320,335]
        object: Identifier[320,327] name="console"
        property: Identifier[328,335] name="operand"
      right: Literal[339,340] value=2 raw="2"
  body[9]: ExpressionStatement[342,366]
    expression: BinaryExpression[342,365] operator="=="
      left: MemberExpression[342,357]
        object: Identifier[342,349] name="console"
        property: Identifier[350,357] name="operand"
      right: Literal[361,365] raw="null"
  body[10]: ExpressionStatement[367,396]
    expression: BinaryExpression[367,395] operator="!="
      left: MemberExpression[367,382]
        object: Identifier[367,374] name="console"
        property: Identifier[375,382] name="operand"
      right: Identifier[386,395] name="undefined"
  body[11]: ExpressionStatement[397,419]
    expression: BinaryExpression[397,418] operator="==="
      left: MemberExpression[397,412]
        object: Identifier[397,404] name="console"
        property: Identifier[405,412] name="operand"
      right: Literal[417,418] value=2 raw="2"
  body[12]: ExpressionStatement[420,442]
    expression: BinaryExpression[420,441] operator="!=="
      left: MemberExpression[420,435]
        object: Identifier[420,427] name="console"
        property: Identifier[428,435] name="operand"
      right: Literal[440,441] value=2 raw="2"
  body[13]: ExpressionStatement[443,463]
    expression: CallExpression[443,462]
      callee: MemberExpression[443,454]
        object: Identifier[443,450] name="console"
        property: Identifier[451,454] name="log"
      arguments: Literal[455,461] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
console.operand = {
  valueOf() {
    console.log("convert");
    return 2;
  },
};
1 < console.operand;
console.operand <= 3;
1 > console.operand;
console.operand >= 3;
console.relation = function () {
  let c = 0;
  c += 1;
  let b = c;
  b < console.operand;
  return 1;
};
console.log(console.relation());
console.operand == 2;
console.operand != 2;
console.operand == null;
console.operand != undefined;
console.operand === 2;
console.operand !== 2;
console.log("done");
```

## prints {"mode":"minify"}: code

```
console.operand={valueOf(){console.log("convert");return 2}};1<console.operand;console.operand<=3;1>console.operand;console.operand>=3;console.relation=function(){let c=0;c+=1;let b=c;b<console.operand;return 1};console.log(console.relation());console.operand==2;console.operand!=2;console.operand==null;console.operand!=undefined;console.operand===2;console.operand!==2;console.log("done");
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
console.operand={valueOf:()=>(console.log("convert"),2)},console.operand>1,console.operand<3,console.operand<1,console.operand<3,console.relation=function(){return console.operand>1,1},console.log(console.relation()),console.operand==2,console.operand!=2,console.log("done");
```

## prints {"mode":"minify","compress":{"unsafe":true,"pureConversions":false},"mangle":false}: code

```
console.operand={valueOf:()=>(console.log("convert"),2)},console.operand>1,console.operand<3,console.operand<1,console.operand<3,console.relation=function(){return console.operand>1,1},console.log(console.relation()),console.operand==2,console.operand!=2,console.log("done");
```

## prints {"mode":"minify","compress":{"pureConversions":true},"mangle":false}: code

```
console.operand={valueOf:()=>(console.log("convert"),2)},console.relation=function(){return 1},console.log(console.relation()),console.log("done");
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
console.operand={valueOf:()=>(console.log("convert"),2)},console.operand>1,console.operand<3,console.operand<1,console.operand<3,console.relation=function(){return console.operand>1,1},console.log(console.relation()),console.operand==2,console.operand!=2,console.log("done");
```

## prints {"mode":"copy"}: code

```
console.operand = {
	valueOf() {
		console.log("convert");
		return 2;
	}
};
1 < console.operand;
console.operand <= 3;
1 > console.operand;
console.operand >= 3;
console.relation = function () {
	let c = 0;
	c += 1;
	let b = c;
	b < console.operand;
	return 1;
};
console.log(console.relation());
console.operand == 2;
console.operand != 2;
console.operand == null;
console.operand != undefined;
console.operand === 2;
console.operand !== 2;
console.log("done");

```
