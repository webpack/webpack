## tokenizes: tokens

```
export[0,6] function[7,15] name[16,22] ([22,23] name[23,28] ,[28,29] name[30,36] ,[36,37] name[38,44] )[44,45] {[46,47] if[49,51] ([52,53] name[53,58] )[58,59] return[60,66] string[67,73|68,72]="skip" ;[73,74] if[76,78] ([79,80] !/~[80,81] name[81,87] )[87,88] return[89,95] null[96,100] ;[100,101] var[103,106] name[107,112] ;[112,113] return[115,121] ([122,123] name[123,128] =[129,130] name[131,137] .[137,138] name[138,142] ([142,143] )[143,144] )[144,145] &&[146,148] name[149,154] .[154,155] name[155,160] ;[160,161] }[162,163] const[164,169] name[170,176] =[177,178] {[179,180] name[182,186] ([186,187] )[187,188] {[189,190] name[193,200] .[200,201] name[201,204] ([204,205] string[205,211|206,210]="read" )[211,212] ;[212,213] return[216,222] {[223,224] name[225,230] :[230,231] num[232,234] }[235,236] ;[236,237] }[239,240] }[241,242] ;[242,243] name[244,251] .[251,252] name[252,255] ([255,256] name[256,262] ([262,263] true[263,267] ,[267,268] true[269,273] ,[273,274] name[275,281] )[281,282] ,[282,283] name[284,290] ([290,291] false[291,296] ,[296,297] false[298,303] ,[303,304] name[305,311] )[311,312] ,[312,313] name[314,320] ([320,321] false[321,326] ,[326,327] true[328,332] ,[332,333] name[334,340] )[340,341] )[341,342] ;[342,343] export[344,350] function[351,359] name[360,376] ([376,377] name[377,381] )[381,382] {[383,384] if[386,388] ([389,390] name[390,394] )[394,395] return[396,402] num[403,404] ;[404,405] var[407,410] name[411,416] =[417,418] name[419,425] .[425,426] name[426,430] ([430,431] )[431,432] ;[432,433] return[435,441] name[442,447] .[447,448] name[448,453] ;[453,454] }[455,456] name[457,464] .[464,465] name[465,468] ([468,469] name[469,485] ([485,486] true[486,490] )[490,491] ,[491,492] name[493,509] ([509,510] false[510,515] )[515,516] )[516,517] ;[517,518] end=519
```

## parses: tree

```
Program[0,519] sourceType="module"
  body[0]: ExportNamedDeclaration[0,163]
    declaration: FunctionDeclaration[7,163]
      id: Identifier[16,22] name="choose"
      params[0]: Identifier[23,28] name="first"
      params[1]: Identifier[30,36] name="second"
      params[2]: Identifier[38,44] name="source"
      body: BlockStatement[46,163]
        body[0]: IfStatement[49,74]
          test: Identifier[53,58] name="first"
          consequent: ReturnStatement[60,74]
            argument: Literal[67,73] value="skip" raw="\"skip\""
        body[1]: IfStatement[76,101]
          test: UnaryExpression[80,87] prefix operator="!"
            argument: Identifier[81,87] name="second"
          consequent: ReturnStatement[89,101]
            argument: Literal[96,100] raw="null"
        body[2]: VariableDeclaration[103,113] kind="var"
          declarations: VariableDeclarator[107,112]
            id: Identifier[107,112] name="value"
        body[3]: ReturnStatement[115,161]
          argument: LogicalExpression[122,160] operator="&&"
            left: AssignmentExpression[123,144] operator="="
              left: Identifier[123,128] name="value"
              right: CallExpression[131,144]
                callee: MemberExpression[131,142]
                  object: Identifier[131,137] name="source"
                  property: Identifier[138,142] name="read"
            right: MemberExpression[149,160]
              object: Identifier[149,154] name="value"
              property: Identifier[155,160] name="value"
  body[1]: VariableDeclaration[164,243] kind="const"
    declarations: VariableDeclarator[170,242]
      id: Identifier[170,176] name="source"
      init: ObjectExpression[179,242]
        properties: Property[182,240] method kind="init"
          key: Identifier[182,186] name="read"
          value: FunctionExpression[186,240]
            body: BlockStatement[189,240]
              body[0]: ExpressionStatement[193,213]
                expression: CallExpression[193,212]
                  callee: MemberExpression[193,204]
                    object: Identifier[193,200] name="console"
                    property: Identifier[201,204] name="log"
                  arguments: Literal[205,211] value="read" raw="\"read\""
              body[1]: ReturnStatement[216,237]
                argument: ObjectExpression[223,236]
                  properties: Property[225,234] kind="init"
                    key: Identifier[225,230] name="value"
                    value: Literal[232,234] value=42 raw="42"
  body[2]: ExpressionStatement[244,343]
    expression: CallExpression[244,342]
      callee: MemberExpression[244,255]
        object: Identifier[244,251] name="console"
        property: Identifier[252,255] name="log"
      arguments[0]: CallExpression[256,282]
        callee: Identifier[256,262] name="choose"
        arguments[0]: Literal[263,267] value=true raw="true"
        arguments[1]: Literal[269,273] value=true raw="true"
        arguments[2]: Identifier[275,281] name="source"
      arguments[1]: CallExpression[284,312]
        callee: Identifier[284,290] name="choose"
        arguments[0]: Literal[291,296] value=false raw="false"
        arguments[1]: Literal[298,303] value=false raw="false"
        arguments[2]: Identifier[305,311] name="source"
      arguments[2]: CallExpression[314,341]
        callee: Identifier[314,320] name="choose"
        arguments[0]: Literal[321,326] value=false raw="false"
        arguments[1]: Literal[328,332] value=true raw="true"
        arguments[2]: Identifier[334,340] name="source"
  body[3]: ExportNamedDeclaration[344,456]
    declaration: FunctionDeclaration[351,456]
      id: Identifier[360,376] name="keepsInitializer"
      params: Identifier[377,381] name="test"
      body: BlockStatement[383,456]
        body[0]: IfStatement[386,405]
          test: Identifier[390,394] name="test"
          consequent: ReturnStatement[396,405]
            argument: Literal[403,404] value=0 raw="0"
        body[1]: VariableDeclaration[407,433] kind="var"
          declarations: VariableDeclarator[411,432]
            id: Identifier[411,416] name="value"
            init: CallExpression[419,432]
              callee: MemberExpression[419,430]
                object: Identifier[419,425] name="source"
                property: Identifier[426,430] name="read"
        body[2]: ReturnStatement[435,454]
          argument: MemberExpression[442,453]
            object: Identifier[442,447] name="value"
            property: Identifier[448,453] name="value"
  body[4]: ExpressionStatement[457,518]
    expression: CallExpression[457,517]
      callee: MemberExpression[457,468]
        object: Identifier[457,464] name="console"
        property: Identifier[465,468] name="log"
      arguments[0]: CallExpression[469,491]
        callee: Identifier[469,485] name="keepsInitializer"
        arguments: Literal[486,490] value=true raw="true"
      arguments[1]: CallExpression[493,516]
        callee: Identifier[493,509] name="keepsInitializer"
        arguments: Literal[510,515] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
export function choose(first, second, source) {
  if (first) return "skip";
  if (!second) return null;
  var value;
  return (value = source.read()) && value.value;
}
const source =
  {
    read() {
      console.log("read");
      return { value: 42 };
    }
  };
console.log(
  choose(true, true, source),
  choose(false, false, source),
  choose(false, true, source)
);
export function keepsInitializer(test) {
  if (test) return 0;
  var value = source.read();
  return value.value;
}
console.log(keepsInitializer(true), keepsInitializer(false));
```

## prints {"mode":"minify"}: code

```
export function choose(first,second,source){if(first)return"skip";if(!second)return null;var value;return(value=source.read())&&value.value}const source={read(){console.log("read");return{value:42}}};console.log(choose(true,true,source),choose(false,false,source),choose(false,true,source));export function keepsInitializer(test){if(test)return 0;var value=source.read();return value.value}console.log(keepsInitializer(true),keepsInitializer(false));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false,"module":true}: code

```
export function choose(first,second,source){var value;return first?"skip":second?(value=source.read())&&value.value:null}let source={read:()=>(console.log("read"),{value:42})};console.log(choose(!0,!0,source),choose(!1,!1,source),choose(!1,!0,source));export function keepsInitializer(test){return test?0:source.read().value}console.log(keepsInitializer(!0),keepsInitializer(!1));
```

## prints {"mode":"copy"}: code

```
export function choose(first, second, source) {
	if (first) return "skip";
	if (!second) return null;
	var value;
	return (value = source.read()) && value.value;
}
const source = {
	read() {
		console.log("read");
		return { value: 42 };
	}
};
console.log(choose(true, true, source), choose(false, false, source), choose(false, true, source));
export function keepsInitializer(test) {
	if (test) return 0;
	var value = source.read();
	return value.value;
}
console.log(keepsInitializer(true), keepsInitializer(false));

```
