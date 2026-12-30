## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,30] ([30,31] name[31,37] ,[37,38] name[39,46] )[46,47] {[48,49] for[51,54] ([55,56] const[56,61] name[62,68] name[69,71] name[72,79] )[79,80] {[81,82] name[85,91] [[91,92] name[92,98] .[98,99] name[99,102] ][102,103] =[104,105] name[106,112] .[112,113] name[113,118] ;[118,119] }[121,122] }[123,124] function[125,133] name[134,140] ([140,141] name[141,145] ,[145,146] name[147,154] ,[154,155] name[156,163] )[163,164] {[165,166] if[168,170] ([171,172] name[172,179] )[179,180] name[181,188] ([188,189] name[189,193] .[193,194] name[194,203] ,[203,204] name[205,212] )[212,213] ;[213,214] if[216,218] ([219,220] name[220,227] )[227,228] name[229,236] ([236,237] name[237,241] ,[241,242] name[243,250] )[250,251] ;[251,252] return[254,260] name[261,265] ;[265,266] }[267,268] const[269,274] name[275,279] =[280,281] ([282,283] function[283,291] ([291,292] )[292,293] {[294,295] function[297,305] name[306,310] ([310,311] )[311,312] {[313,314] }[314,315] name[317,323] ([323,324] name[324,328] ,[328,329] [[330,331] {[331,332] name[333,336] :[336,337] string[338,344|339,343]="read" ,[344,345] name[346,351] :[351,352] function[353,361] ([361,362] )[362,363] {[364,365] return[366,372] num[373,375] ;[375,376] }[377,378] }[379,380] ][380,381] )[381,382] ;[382,383] return[385,391] name[392,396] ;[396,397] }[398,399] )[399,400] ([400,401] )[401,402] ;[402,403] name[404,411] .[411,412] name[412,415] ([415,416] new[416,419] name[420,424] ([424,425] )[425,426] .[426,427] name[427,431] ([431,432] )[432,433] )[433,434] ;[434,435] name[436,443] ([443,444] name[444,448] ,[448,449] [[450,451] {[451,452] name[453,456] :[456,457] string[458,465|459,464]="label" ,[465,466] name[467,472] :[472,473] string[474,480|475,479]="item" }[481,482] ][482,483] )[483,484] ;[484,485] name[486,493] .[493,494] name[494,497] ([497,498] name[498,502] .[502,503] name[503,508] )[508,509] ;[509,510] end=511
```

## parses: tree

```
Program[0,511] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,124]
    id: Identifier[23,30] name="install"
    params[0]: Identifier[31,37] name="target"
    params[1]: Identifier[39,46] name="methods"
    body: BlockStatement[48,124]
      body: ForOfStatement[51,122]
        left: VariableDeclaration[56,68] kind="const"
          declarations: VariableDeclarator[62,68]
            id: Identifier[62,68] name="method"
        right: Identifier[72,79] name="methods"
        body: BlockStatement[81,122]
          body: ExpressionStatement[85,119]
            expression: AssignmentExpression[85,118] operator="="
              left: MemberExpression[85,103] computed
                object: Identifier[85,91] name="target"
                property: MemberExpression[92,102]
                  object: Identifier[92,98] name="method"
                  property: Identifier[99,102] name="key"
              right: MemberExpression[106,118]
                object: Identifier[106,112] name="method"
                property: Identifier[113,118] name="value"
  body[2]: FunctionDeclaration[125,268]
    id: Identifier[134,140] name="define"
    params[0]: Identifier[141,145] name="Type"
    params[1]: Identifier[147,154] name="methods"
    params[2]: Identifier[156,163] name="statics"
    body: BlockStatement[165,268]
      body[0]: IfStatement[168,214]
        test: Identifier[172,179] name="methods"
        consequent: ExpressionStatement[181,214]
          expression: CallExpression[181,213]
            callee: Identifier[181,188] name="install"
            arguments[0]: MemberExpression[189,203]
              object: Identifier[189,193] name="Type"
              property: Identifier[194,203] name="prototype"
            arguments[1]: Identifier[205,212] name="methods"
      body[1]: IfStatement[216,252]
        test: Identifier[220,227] name="statics"
        consequent: ExpressionStatement[229,252]
          expression: CallExpression[229,251]
            callee: Identifier[229,236] name="install"
            arguments[0]: Identifier[237,241] name="Type"
            arguments[1]: Identifier[243,250] name="statics"
      body[2]: ReturnStatement[254,266]
        argument: Identifier[261,265] name="Type"
  body[3]: VariableDeclaration[269,403] kind="const"
    declarations: VariableDeclarator[275,402]
      id: Identifier[275,279] name="Item"
      init: CallExpression[282,402]
        callee: FunctionExpression[283,399]
          body: BlockStatement[294,399]
            body[0]: FunctionDeclaration[297,315]
              id: Identifier[306,310] name="Item"
              body: BlockStatement[313,315]
            body[1]: ExpressionStatement[317,383]
              expression: CallExpression[317,382]
                callee: Identifier[317,323] name="define"
                arguments[0]: Identifier[324,328] name="Item"
                arguments[1]: ArrayExpression[330,381]
                  elements: ObjectExpression[331,380]
                    properties[0]: Property[333,344] kind="init"
                      key: Identifier[333,336] name="key"
                      value: Literal[338,344] value="read" raw="\"read\""
                    properties[1]: Property[346,378] kind="init"
                      key: Identifier[346,351] name="value"
                      value: FunctionExpression[353,378]
                        body: BlockStatement[364,378]
                          body: ReturnStatement[366,376]
                            argument: Literal[373,375] value=42 raw="42"
            body[2]: ReturnStatement[385,397]
              argument: Identifier[392,396] name="Item"
  body[4]: ExpressionStatement[404,435]
    expression: CallExpression[404,434]
      callee: MemberExpression[404,415]
        object: Identifier[404,411] name="console"
        property: Identifier[412,415] name="log"
      arguments: CallExpression[416,433]
        callee: MemberExpression[416,431]
          object: NewExpression[416,426]
            callee: Identifier[420,424] name="Item"
          property: Identifier[427,431] name="read"
  body[5]: ExpressionStatement[436,485]
    expression: CallExpression[436,484]
      callee: Identifier[436,443] name="install"
      arguments[0]: Identifier[444,448] name="Item"
      arguments[1]: ArrayExpression[450,483]
        elements: ObjectExpression[451,482]
          properties[0]: Property[453,465] kind="init"
            key: Identifier[453,456] name="key"
            value: Literal[458,465] value="label" raw="\"label\""
          properties[1]: Property[467,480] kind="init"
            key: Identifier[467,472] name="value"
            value: Literal[474,480] value="item" raw="\"item\""
  body[6]: ExpressionStatement[486,510]
    expression: CallExpression[486,509]
      callee: MemberExpression[486,497]
        object: Identifier[486,493] name="console"
        property: Identifier[494,497] name="log"
      arguments: MemberExpression[498,508]
        object: Identifier[498,502] name="Item"
        property: Identifier[503,508] name="label"
```

## prints {"mode":"beautify"}: code

```
"use strict";
function install(target, methods) {
  for (const method of methods) {
    target[method.key] = method.value;
  }
}
function define(Type, methods, statics) {
  if (methods) install(Type.prototype, methods);
  if (statics) install(Type, statics);
  return Type;
}
const Item =
  function () {
    function Item() {}
    define(
      Item,
      [
        {
          key: "read",
          value: function () {
            return 42;
          },
        }
      ]
    );
    return Item;
  }();
console.log((new Item()).read());
install(Item, [{ key: "label", value: "item" }]);
console.log(Item.label);
```

## prints {"mode":"minify"}: code

```
"use strict";function install(target,methods){for(const method of methods){target[method.key]=method.value}}function define(Type,methods,statics){if(methods)install(Type.prototype,methods);if(statics)install(Type,statics);return Type}const Item=function(){function Item(){}define(Item,[{key:"read",value:function(){return 42}}]);return Item}();console.log((new Item).read());install(Item,[{key:"label",value:"item"}]);console.log(Item.label);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
"use strict";function install(target,methods){for(let method of methods)target[method.key]=method.value}let Item=function(){var methods1;function Item(){}return methods1=[{key:"read",value:function(){return 42}}],install(Item.prototype,methods1),Item}();console.log((new Item).read()),install(Item,[{key:"label",value:"item"}]),console.log(Item.label);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true}: code

```
"use strict";function install(e,t){for(let o of t)e[o.key]=o.value}let Item=function(){function e(){}return install(e.prototype,[{key:"read",value:function(){return 42}}]),e}();console.log((new Item).read()),install(Item,[{key:"label",value:"item"}]),console.log(Item.label);
```

## prints {"mode":"copy"}: code

```
"use strict";
function install(target, methods) {
	for (const method of methods) {
		target[method.key] = method.value;
	}
}
function define(Type, methods, statics) {
	if (methods) install(Type.prototype, methods);
	if (statics) install(Type, statics);
	return Type;
}
const Item = (function() {
	function Item() {}
	define(Item, [{ key: "read", value: function() { return 42; } }]);
	return Item;
})();
console.log(new Item().read());
install(Item, [{ key: "label", value: "item" }]);
console.log(Item.label);

```
