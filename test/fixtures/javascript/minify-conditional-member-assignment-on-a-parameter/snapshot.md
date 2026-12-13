## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] string[47,53|48,52]="test" )[53,54] ;[54,55] return[57,63] name[64,69] ;[69,70] }[71,72] function[73,81] name[82,85] ([85,86] name[86,92] ,[92,93] name[94,98] )[98,99] {[100,101] if[103,105] ([106,107] name[107,111] ([111,112] name[112,116] )[116,117] )[117,118] name[119,125] .[125,126] name[126,130] =[131,132] string[133,137|134,136]="on" ;[137,138] else[140,144] name[145,151] .[151,152] name[152,156] =[157,158] string[159,164|160,163]="off" ;[164,165] return[167,173] name[174,180] .[180,181] name[181,185] ;[185,186] }[187,188] function[189,197] name[198,204] ([204,205] name[205,211] ,[211,212] name[213,217] )[217,218] {[219,220] name[222,226] ([226,227] name[227,236] )[236,237] &&[238,240] name[241,245] ?[246,247] ([248,249] name[249,255] .[255,256] name[256,260] =[261,262] num[263,264] )[264,265] :[266,267] ([268,269] name[269,275] .[275,276] name[276,280] =[281,282] num[283,284] )[284,285] ;[285,286] return[288,294] name[295,301] .[301,302] name[302,306] ;[306,307] }[308,309] var[310,313] name[314,320] =[321,322] {[323,324] name[326,329] name[330,334] ([334,335] name[335,340] )[340,341] {[342,343] name[346,349] .[349,350] name[350,354] ([354,355] string[355,361|356,360]="set " +/-[362,363] name[364,369] )[369,370] ;[370,371] }[373,374] }[375,376] ;[376,377] name[378,385] .[385,386] name[386,389] ([389,390] name[390,393] ([393,394] {[394,395] }[395,396] ,[396,397] num[398,399] )[399,400] ,[400,401] name[402,405] ([405,406] {[406,407] }[407,408] ,[408,409] num[410,411] )[411,412] ,[412,413] name[414,417] ([417,418] name[418,424] ,[424,425] num[426,427] )[427,428] ,[428,429] name[430,436] ([436,437] {[437,438] }[438,439] ,[439,440] num[441,442] )[442,443] ,[443,444] name[445,448] .[448,449] name[449,453] ([453,454] )[454,455] )[455,456] ;[456,457] end=458
```

## parses: tree

```
Program[0,458] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,72]
    id: Identifier[23,27] name="test"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,72]
      body[0]: ExpressionStatement[38,55]
        expression: CallExpression[38,54]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Literal[47,53] value="test" raw="\"test\""
      body[1]: ReturnStatement[57,70]
        argument: Identifier[64,69] name="value"
  body[2]: FunctionDeclaration[73,188]
    id: Identifier[82,85] name="set"
    params[0]: Identifier[86,92] name="target"
    params[1]: Identifier[94,98] name="flag"
    body: BlockStatement[100,188]
      body[0]: IfStatement[103,165]
        test: CallExpression[107,117]
          callee: Identifier[107,111] name="test"
          arguments: Identifier[112,116] name="flag"
        consequent: ExpressionStatement[119,138]
          expression: AssignmentExpression[119,137] operator="="
            left: MemberExpression[119,130]
              object: Identifier[119,125] name="target"
              property: Identifier[126,130] name="mode"
            right: Literal[133,137] value="on" raw="\"on\""
        alternate: ExpressionStatement[145,165]
          expression: AssignmentExpression[145,164] operator="="
            left: MemberExpression[145,156]
              object: Identifier[145,151] name="target"
              property: Identifier[152,156] name="mode"
            right: Literal[159,164] value="off" raw="\"off\""
      body[1]: ReturnStatement[167,186]
        argument: MemberExpression[174,185]
          object: Identifier[174,180] name="target"
          property: Identifier[181,185] name="mode"
  body[3]: FunctionDeclaration[189,309]
    id: Identifier[198,204] name="mapped"
    params[0]: Identifier[205,211] name="target"
    params[1]: Identifier[213,217] name="flag"
    body: BlockStatement[219,309]
      body[0]: ExpressionStatement[222,286]
        expression: ConditionalExpression[222,285]
          test: LogicalExpression[222,245] operator="&&"
            left: CallExpression[222,237]
              callee: Identifier[222,226] name="test"
              arguments: Identifier[227,236] name="arguments"
            right: Identifier[241,245] name="flag"
          consequent: AssignmentExpression[249,264] operator="="
            left: MemberExpression[249,260]
              object: Identifier[249,255] name="target"
              property: Identifier[256,260] name="mode"
            right: Literal[263,264] value=1 raw="1"
          alternate: AssignmentExpression[269,284] operator="="
            left: MemberExpression[269,280]
              object: Identifier[269,275] name="target"
              property: Identifier[276,280] name="mode"
            right: Literal[283,284] value=2 raw="2"
      body[1]: ReturnStatement[288,307]
        argument: MemberExpression[295,306]
          object: Identifier[295,301] name="target"
          property: Identifier[302,306] name="mode"
  body[4]: VariableDeclaration[310,377] kind="var"
    declarations: VariableDeclarator[314,376]
      id: Identifier[314,320] name="object"
      init: ObjectExpression[323,376]
        properties: Property[326,374] kind="set"
          key: Identifier[330,334] name="mode"
          value: FunctionExpression[334,374]
            params: Identifier[335,340] name="value"
            body: BlockStatement[342,374]
              body: ExpressionStatement[346,371]
                expression: CallExpression[346,370]
                  callee: MemberExpression[346,354]
                    object: Identifier[346,349] name="log"
                    property: Identifier[350,354] name="push"
                  arguments: BinaryExpression[355,369] operator="+"
                    left: Literal[355,361] value="set " raw="\"set \""
                    right: Identifier[364,369] name="value"
  body[5]: ExpressionStatement[378,457]
    expression: CallExpression[378,456]
      callee: MemberExpression[378,389]
        object: Identifier[378,385] name="console"
        property: Identifier[386,389] name="log"
      arguments[0]: CallExpression[390,400]
        callee: Identifier[390,393] name="set"
        arguments[0]: ObjectExpression[394,396]
        arguments[1]: Literal[398,399] value=1 raw="1"
      arguments[1]: CallExpression[402,412]
        callee: Identifier[402,405] name="set"
        arguments[0]: ObjectExpression[406,408]
        arguments[1]: Literal[410,411] value=0 raw="0"
      arguments[2]: CallExpression[414,428]
        callee: Identifier[414,417] name="set"
        arguments[0]: Identifier[418,424] name="object"
        arguments[1]: Literal[426,427] value=1 raw="1"
      arguments[3]: CallExpression[430,443]
        callee: Identifier[430,436] name="mapped"
        arguments[0]: ObjectExpression[437,439]
        arguments[1]: Literal[441,442] value=1 raw="1"
      arguments[4]: CallExpression[445,455]
        callee: MemberExpression[445,453]
          object: Identifier[445,448] name="log"
          property: Identifier[449,453] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function test(value) {
  log.push("test");
  return value;
}
function set(target, flag) {
  if (test(flag)) target.mode = "on"; else target.mode = "off";
  return target.mode;
}
function mapped(target, flag) {
  test(arguments) && flag ? target.mode = 1 : target.mode = 2;
  return target.mode;
}
var object =
  {
    set mode(value) {
      log.push("set " + value);
    }
  };
console.log(set({}, 1), set({}, 0), set(object, 1), mapped({}, 1), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function test(value){log.push("test");return value}function set(target,flag){if(test(flag))target.mode="on";else target.mode="off";return target.mode}function mapped(target,flag){test(arguments)&&flag?target.mode=1:target.mode=2;return target.mode}var object={set mode(value){log.push("set "+value)}};console.log(set({},1),set({},0),set(object,1),mapped({},1),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function test(value){return log.push("test"),value}function set(target,flag){return target.mode=test(flag)?"on":"off",target.mode}function mapped(target,flag){return test(arguments)&&flag?target.mode=1:target.mode=2,target.mode}var object={set mode(value){log.push("set "+value)}};console.log(set({},1),set({},0),set(object,1),mapped({},1),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function test(value){return log.push(`test`),value}function set(target,flag){return target.mode=test(flag)?`on`:`off`,target.mode}function mapped(target,flag){return test(arguments)&&flag?target.mode=1:target.mode=2,target.mode}var object={set mode(value){log.push(`set `+value)}};console.log(set({},1),set({},0),set(object,1),mapped({},1),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function test(value) {
	log.push("test");
	return value;
}
function set(target, flag) {
	if (test(flag)) target.mode = "on";
	else target.mode = "off";
	return target.mode;
}
function mapped(target, flag) {
	test(arguments) && flag ? (target.mode = 1) : (target.mode = 2);
	return target.mode;
}
var object = {
	set mode(value) {
		log.push("set " + value);
	}
};
console.log(set({}, 1), set({}, 0), set(object, 1), mapped({}, 1), log.join());

```
