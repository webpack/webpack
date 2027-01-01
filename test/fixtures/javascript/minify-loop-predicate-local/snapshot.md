## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] )[18,19] {[20,21] var[23,26] name[27,31] =[32,33] function[34,42] ([43,44] name[44,49] )[49,50] {[51,52] var[55,58] name[59,63] =[64,65] name[66,71] .[71,72] name[72,76] ;[76,77] return[80,86] name[87,91] &&[92,94] name[95,99] .[99,100] name[100,105] ==/!=/===/!==[106,109] name[110,114] .[114,115] name[115,118] ;[118,119] }[121,122] ;[122,123] while[125,130] ([131,132] name[132,136] ([136,137] name[137,141] )[141,142] )[142,143] name[144,148] =[149,150] name[151,155] .[155,156] name[156,160] ;[160,161] return[163,169] name[170,174] ;[174,175] }[176,177] var[178,181] name[182,186] =[187,188] {[189,190] name[191,194] name[195,199] ([199,200] )[200,201] {[202,203] name[204,211] .[211,212] name[212,215] ([215,216] string[216,222|217,221]="read" )[222,223] ;[223,224] return[225,231] {[232,233] name[234,239] :[239,240] num[241,242] ,[242,243] name[244,247] :[247,248] num[249,250] }[251,252] ;[252,253] }[254,255] }[256,257] ;[257,258] name[259,266] .[266,267] name[267,270] ([270,271] name[271,275] ([275,276] name[276,280] )[280,281] .[281,282] name[282,287] ,[287,288] name[289,293] ([293,294] {[294,295] name[296,301] :[301,302] num[303,304] }[305,306] )[306,307] .[307,308] name[308,313] )[313,314] ;[314,315] end=316
```

## parses: tree

```
Program[0,316] sourceType="module"
  body[0]: FunctionDeclaration[0,177]
    id: Identifier[9,13] name="walk"
    params: Identifier[14,18] name="item"
    body: BlockStatement[20,177]
      body[0]: VariableDeclaration[23,123] kind="var"
        declarations: VariableDeclarator[27,122]
          id: Identifier[27,31] name="more"
          init: FunctionExpression[34,122]
            params: Identifier[44,49] name="value"
            body: BlockStatement[51,122]
              body[0]: VariableDeclaration[55,77] kind="var"
                declarations: VariableDeclarator[59,76]
                  id: Identifier[59,63] name="next"
                  init: MemberExpression[66,76]
                    object: Identifier[66,71] name="value"
                    property: Identifier[72,76] name="next"
              body[1]: ReturnStatement[80,119]
                argument: LogicalExpression[87,118] operator="&&"
                  left: Identifier[87,91] name="next"
                  right: BinaryExpression[95,118] operator="!=="
                    left: MemberExpression[95,105]
                      object: Identifier[95,99] name="next"
                      property: Identifier[100,105] name="start"
                    right: MemberExpression[110,118]
                      object: Identifier[110,114] name="next"
                      property: Identifier[115,118] name="end"
      body[1]: WhileStatement[125,161]
        test: CallExpression[132,142]
          callee: Identifier[132,136] name="more"
          arguments: Identifier[137,141] name="item"
        body: ExpressionStatement[144,161]
          expression: AssignmentExpression[144,160] operator="="
            left: Identifier[144,148] name="item"
            right: MemberExpression[151,160]
              object: Identifier[151,155] name="item"
              property: Identifier[156,160] name="next"
      body[2]: ReturnStatement[163,175]
        argument: Identifier[170,174] name="item"
  body[1]: VariableDeclaration[178,258] kind="var"
    declarations: VariableDeclarator[182,257]
      id: Identifier[182,186] name="root"
      init: ObjectExpression[189,257]
        properties: Property[191,255] kind="get"
          key: Identifier[195,199] name="next"
          value: FunctionExpression[199,255]
            body: BlockStatement[202,255]
              body[0]: ExpressionStatement[204,224]
                expression: CallExpression[204,223]
                  callee: MemberExpression[204,215]
                    object: Identifier[204,211] name="console"
                    property: Identifier[212,215] name="log"
                  arguments: Literal[216,222] value="read" raw="\"read\""
              body[1]: ReturnStatement[225,253]
                argument: ObjectExpression[232,252]
                  properties[0]: Property[234,242] kind="init"
                    key: Identifier[234,239] name="start"
                    value: Literal[241,242] value=1 raw="1"
                  properties[1]: Property[244,250] kind="init"
                    key: Identifier[244,247] name="end"
                    value: Literal[249,250] value=2 raw="2"
  body[2]: ExpressionStatement[259,315]
    expression: CallExpression[259,314]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments[0]: MemberExpression[271,287]
        object: CallExpression[271,281]
          callee: Identifier[271,275] name="walk"
          arguments: Identifier[276,280] name="root"
        property: Identifier[282,287] name="start"
      arguments[1]: MemberExpression[289,313]
        object: CallExpression[289,307]
          callee: Identifier[289,293] name="walk"
          arguments: ObjectExpression[294,306]
            properties: Property[296,304] kind="init"
              key: Identifier[296,301] name="start"
              value: Literal[303,304] value=3 raw="3"
        property: Identifier[308,313] name="start"
```

## prints {"mode":"beautify"}: code

```
function walk(item) {
  var more = function (value) {
    var next = value.next;
    return next && next.start !== next.end;
  };
  while (more(item)) item = item.next;
  return item;
}
var root = {
  get next() {
    console.log("read");
    return { start: 1, end: 2 };
  },
};
console.log(walk(root).start, walk({ start: 3 }).start);
```

## prints {"mode":"minify"}: code

```
function walk(item){var more=function(value){var next=value.next;return next&&next.start!==next.end};while(more(item))item=item.next;return item}var root={get next(){console.log("read");return{start:1,end:2}}};console.log(walk(root).start,walk({start:3}).start);
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"evaluate":true,"inline":3,"join_vars":true,"loops":true,"reduce_vars":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false}: code

```
function walk(item){for(var next;(next=item.next)&&next.start!==next.end;)item=item.next;return item}var root={get next(){return console.log("read"),{start:1,end:2}}};console.log(walk(root).start,walk({start:3}).start);
```

## prints {"mode":"copy"}: code

```
function walk(item) {
	var more = function (value) {
		var next = value.next;
		return next && next.start !== next.end;
	};
	while (more(item)) item = item.next;
	return item;
}
var root = { get next() { console.log("read"); return { start: 1, end: 2 }; } };
console.log(walk(root).start, walk({ start: 3 }).start);

```
