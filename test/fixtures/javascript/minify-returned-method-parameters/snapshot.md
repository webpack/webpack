## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,16] ,[16,17] name[18,21] )[21,22] {[23,24] return[26,32] [[33,34] {[37,38] name[39,43] :[43,44] function[45,53] ([54,55] name[55,56] )[56,57] {[58,59] return[60,66] name[67,69] ([69,70] name[70,71] )[71,72] ;[72,73] }[74,75] }[76,77] ,[77,78] {[81,82] name[83,87] :[87,88] function[89,97] ([98,99] name[99,100] )[100,101] {[102,103] return[104,110] null[111,115] ;[115,116] }[117,118] }[119,120] ,[120,121] {[124,125] name[126,130] :[130,131] function[132,140] ([141,142] name[142,143] )[143,144] {[145,146] return[147,153] name[154,156] ([156,157] name[157,160] )[160,161] ;[161,162] }[163,164] }[165,166] ][168,169] ;[169,170] }[171,172] for[173,176] ([177,178] const[178,183] name[184,188] name[189,191] name[192,196] ([196,197] name[197,203] ,[203,204] string[205,208|206,207]="3" )[208,209] .[209,210] name[210,216] ([216,217] name[217,221] ([221,222] name[222,228] ,[228,229] num[230,231] )[231,232] )[232,233] )[233,234] {[235,236] name[238,245] .[245,246] name[246,249] ([249,250] name[250,254] .[254,255] name[255,259] .[259,260] name[260,266] ,[266,267] name[268,272] .[272,273] name[273,282] ([282,283] name[283,287] .[287,288] name[288,292] ([292,293] num[293,295] )[295,296] )[296,297] )[297,298] ;[298,299] }[300,301] end=302
```

## parses: tree

```
Program[0,302] sourceType="module"
  body[0]: FunctionDeclaration[0,172]
    id: Identifier[9,13] name="list"
    params[0]: Identifier[14,16] name="fn"
    params[1]: Identifier[18,21] name="arg"
    body: BlockStatement[23,172]
      body: ReturnStatement[26,170]
        argument: ArrayExpression[33,169]
          elements[0]: ObjectExpression[37,77]
            properties: Property[39,75] kind="init"
              key: Identifier[39,43] name="init"
              value: FunctionExpression[45,75]
                params: Identifier[55,56] name="x"
                body: BlockStatement[58,75]
                  body: ReturnStatement[60,73]
                    argument: CallExpression[67,72]
                      callee: Identifier[67,69] name="fn"
                      arguments: Identifier[70,71] name="x"
          elements[1]: ObjectExpression[81,120]
            properties: Property[83,118] kind="init"
              key: Identifier[83,87] name="init"
              value: FunctionExpression[89,118]
                params: Identifier[99,100] name="_"
                body: BlockStatement[102,118]
                  body: ReturnStatement[104,116]
                    argument: Literal[111,115] raw="null"
          elements[2]: ObjectExpression[124,166]
            properties: Property[126,164] kind="init"
              key: Identifier[126,130] name="init"
              value: FunctionExpression[132,164]
                params: Identifier[142,143] name="_"
                body: BlockStatement[145,164]
                  body: ReturnStatement[147,162]
                    argument: CallExpression[154,161]
                      callee: Identifier[154,156] name="fn"
                      arguments: Identifier[157,160] name="arg"
  body[1]: ForOfStatement[173,301]
    left: VariableDeclaration[178,188] kind="const"
      declarations: VariableDeclarator[184,188]
        id: Identifier[184,188] name="item"
    right: CallExpression[192,233]
      callee: MemberExpression[192,216]
        object: CallExpression[192,209]
          callee: Identifier[192,196] name="list"
          arguments[0]: Identifier[197,203] name="Number"
          arguments[1]: Literal[205,208] value="3" raw="\"3\""
        property: Identifier[210,216] name="concat"
      arguments: CallExpression[217,232]
        callee: Identifier[217,221] name="list"
        arguments[0]: Identifier[222,228] name="String"
        arguments[1]: Literal[230,231] value=7 raw="7"
    body: BlockStatement[235,301]
      body: ExpressionStatement[238,299]
        expression: CallExpression[238,298]
          callee: MemberExpression[238,249]
            object: Identifier[238,245] name="console"
            property: Identifier[246,249] name="log"
          arguments[0]: MemberExpression[250,266]
            object: MemberExpression[250,259]
              object: Identifier[250,254] name="item"
              property: Identifier[255,259] name="init"
            property: Identifier[260,266] name="length"
          arguments[1]: CallExpression[268,297]
            callee: MemberExpression[268,282]
              object: Identifier[268,272] name="JSON"
              property: Identifier[273,282] name="stringify"
            arguments: CallExpression[283,296]
              callee: MemberExpression[283,292]
                object: Identifier[283,287] name="item"
                property: Identifier[288,292] name="init"
              arguments: Literal[293,295] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
function list(fn, arg) {
  return [
    {
      init: function (x) {
        return fn(x);
      },
    },
    {
      init: function (_) {
        return null;
      },
    },
    {
      init: function (_) {
        return fn(arg);
      },
    }
  ];
}
for (const item of list(Number, "3").concat(list(String, 7))) {
  console.log(item.init.length, JSON.stringify(item.init(42)));
}
```

## prints {"mode":"minify"}: code

```
function list(fn,arg){return[{init:function(x){return fn(x)}},{init:function(_){return null}},{init:function(_){return fn(arg)}}]}for(const item of list(Number,"3").concat(list(String,7))){console.log(item.init.length,JSON.stringify(item.init(42)))}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function list(fn,arg){return[{init:function(x){return fn(x)}},{init:function(_){return null}},{init:function(_){return fn(arg)}}]}for(let item of list(Number,"3").concat(list(String,7)))console.log(item.init.length,JSON.stringify(item.init(42)));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true}: code

```
function list(n,t){return[{init:function(t){return n(t)}},{init:function(t){return null}},{init:function(i){return n(t)}}]}for(let n of list(Number,"3").concat(list(String,7)))console.log(n.init.length,JSON.stringify(n.init(42)));
```

## prints {"mode":"copy"}: code

```
function list(fn, arg) {
	return [
		{ init: function (x) { return fn(x); } },
		{ init: function (_) { return null; } },
		{ init: function (_) { return fn(arg); } }
	];
}
for (const item of list(Number, "3").concat(list(String, 7))) {
	console.log(item.init.length, JSON.stringify(item.init(42)));
}

```
