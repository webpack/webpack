## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[16,20] :[20,21] string[22,30|23,29]="holder" ,[30,31] name[33,37] ([37,38] )[38,39] {[40,41] return[44,50] this[51,55] ==/!=/===/!==[56,59] name[60,69] ?[70,71] string[72,81|73,80]="unbound" :[82,83] this[84,88] .[88,89] name[89,93] ;[93,94] }[96,97] }[98,99] ;[99,100] var[101,104] name[105,110] =[111,112] {[113,114] }[114,115] ;[115,116] function[117,125] name[126,130] ([130,131] name[131,137] )[137,138] {[139,140] name[142,145] name[146,152] ;[152,153] return[155,161] ([162,163] name[163,169] =[170,171] name[172,178] .[178,179] name[179,183] )[183,184] ==/!=/===/!==[185,187] null[188,192] ?[193,194] void[195,199] num[200,201] :[202,203] name[204,210] ([210,211] )[211,212] ;[212,213] }[214,215] function[216,224] name[225,231] ([231,232] name[232,238] )[238,239] {[240,241] name[243,246] name[247,253] ;[253,254] return[256,262] ([263,264] name[264,270] =[271,272] name[273,279] .[279,280] name[280,284] )[284,285] ==/!=/===/!==[286,288] null[289,293] ?[294,295] void[296,300] num[301,302] :[303,304] name[305,311] .[311,312] name[312,316] ;[316,317] }[318,319] name[320,327] .[327,328] name[328,331] ([331,332] name[332,336] ([336,337] name[337,343] )[343,344] ,[344,345] name[346,350] ([350,351] name[351,356] )[356,357] ,[357,358] name[359,365] ([365,366] name[366,372] )[372,373] ,[373,374] name[375,381] ([381,382] name[382,387] )[387,388] )[388,389] ;[389,390] end=391
```

## parses: tree

```
Program[0,391] sourceType="module"
  body[0]: VariableDeclaration[0,100] kind="var"
    declarations: VariableDeclarator[4,99]
      id: Identifier[4,10] name="holder"
      init: ObjectExpression[13,99]
        properties[0]: Property[16,30] kind="init"
          key: Identifier[16,20] name="name"
          value: Literal[22,30] value="holder" raw="\"holder\""
        properties[1]: Property[33,97] method kind="init"
          key: Identifier[33,37] name="read"
          value: FunctionExpression[37,97]
            body: BlockStatement[40,97]
              body: ReturnStatement[44,94]
                argument: ConditionalExpression[51,93]
                  test: BinaryExpression[51,69] operator="==="
                    left: ThisExpression[51,55]
                    right: Identifier[60,69] name="undefined"
                  consequent: Literal[72,81] value="unbound" raw="\"unbound\""
                  alternate: MemberExpression[84,93]
                    object: ThisExpression[84,88]
                    property: Identifier[89,93] name="name"
  body[1]: VariableDeclaration[101,116] kind="var"
    declarations: VariableDeclarator[105,115]
      id: Identifier[105,110] name="empty"
      init: ObjectExpression[113,115]
  body[2]: FunctionDeclaration[117,215]
    id: Identifier[126,130] name="call"
    params: Identifier[131,137] name="object"
    body: BlockStatement[139,215]
      body[0]: VariableDeclaration[142,153] kind="let"
        declarations: VariableDeclarator[146,152]
          id: Identifier[146,152] name="method"
      body[1]: ReturnStatement[155,213]
        argument: ConditionalExpression[162,212]
          test: BinaryExpression[162,192] operator="=="
            left: AssignmentExpression[163,183] operator="="
              left: Identifier[163,169] name="method"
              right: MemberExpression[172,183]
                object: Identifier[172,178] name="object"
                property: Identifier[179,183] name="read"
            right: Literal[188,192] raw="null"
          consequent: UnaryExpression[195,201] prefix operator="void"
            argument: Literal[200,201] value=0 raw="0"
          alternate: CallExpression[204,212]
            callee: Identifier[204,210] name="method"
  body[3]: FunctionDeclaration[216,319]
    id: Identifier[225,231] name="member"
    params: Identifier[232,238] name="object"
    body: BlockStatement[240,319]
      body[0]: VariableDeclaration[243,254] kind="let"
        declarations: VariableDeclarator[247,253]
          id: Identifier[247,253] name="method"
      body[1]: ReturnStatement[256,317]
        argument: ConditionalExpression[263,316]
          test: BinaryExpression[263,293] operator="=="
            left: AssignmentExpression[264,284] operator="="
              left: Identifier[264,270] name="method"
              right: MemberExpression[273,284]
                object: Identifier[273,279] name="object"
                property: Identifier[280,284] name="read"
            right: Literal[289,293] raw="null"
          consequent: UnaryExpression[296,302] prefix operator="void"
            argument: Literal[301,302] value=0 raw="0"
          alternate: MemberExpression[305,316]
            object: Identifier[305,311] name="method"
            property: Identifier[312,316] name="name"
  body[4]: ExpressionStatement[320,390]
    expression: CallExpression[320,389]
      callee: MemberExpression[320,331]
        object: Identifier[320,327] name="console"
        property: Identifier[328,331] name="log"
      arguments[0]: CallExpression[332,344]
        callee: Identifier[332,336] name="call"
        arguments: Identifier[337,343] name="holder"
      arguments[1]: CallExpression[346,357]
        callee: Identifier[346,350] name="call"
        arguments: Identifier[351,356] name="empty"
      arguments[2]: CallExpression[359,373]
        callee: Identifier[359,365] name="member"
        arguments: Identifier[366,372] name="holder"
      arguments[3]: CallExpression[375,388]
        callee: Identifier[375,381] name="member"
        arguments: Identifier[382,387] name="empty"
```

## prints {"mode":"beautify"}: code

```
var holder =
  {
    name: "holder",
    read() {
      return this === undefined ? "unbound" : this.name;
    }
  };
var empty = {};
function call(object) {
  let method;
  return (method = object.read) == null ? void 0 : method();
}
function member(object) {
  let method;
  return (method = object.read) == null ? void 0 : method.name;
}
console.log(call(holder), call(empty), member(holder), member(empty));
```

## prints {"mode":"minify"}: code

```
var holder={name:"holder",read(){return this===undefined?"unbound":this.name}};var empty={};function call(object){let method;return(method=object.read)==null?void 0:method()}function member(object){let method;return(method=object.read)==null?void 0:method.name}console.log(call(holder),call(empty),member(holder),member(empty));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
var holder={name:`holder`,read(){return this===void 0?`unbound`:this.name}},empty={};function call(object){return(0,object.read)?.()}function member(object){return object.read?.name}console.log(call(holder),call(empty),member(holder),member(empty));
```

## prints {"mode":"copy"}: code

```
var holder = {
	name: "holder",
	read() {
		return this === undefined ? "unbound" : this.name;
	}
};
var empty = {};
function call(object) {
	let method;
	return (method = object.read) == null ? void 0 : method();
}
function member(object) {
	let method;
	return (method = object.read) == null ? void 0 : method.name;
}
console.log(call(holder), call(empty), member(holder), member(empty));

```
