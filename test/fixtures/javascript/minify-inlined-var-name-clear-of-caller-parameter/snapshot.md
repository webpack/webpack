## tokenizes: tokens

```
name[0,10] .[10,11] name[11,15] =[16,17] string[18,24|19,23]="rect" ;[24,25] name[26,36] .[36,37] name[37,40] =[41,42] function[43,51] ([52,53] name[53,61] )[61,62] {[63,64] return[66,72] name[73,81] ([81,82] null[82,86] ,[86,87] {[88,89] name[92,96] :[96,97] function[98,106] ([107,108] name[108,109] )[109,110] {[111,112] name[116,123] .[123,124] name[124,127] ([127,128] string[128,135|129,134]="shown" ,[135,136] name[137,138] )[138,139] ;[139,140] }[143,144] }[146,147] )[147,148] ;[148,149] }[150,151] ;[151,152] function[154,162] name[163,167] ([167,168] name[168,172] )[172,173] {[174,175] var[177,180] name[181,185] =[186,187] name[188,198] .[198,199] name[199,203] ;[203,204] name[206,210] .[210,211] name[211,215] ([215,216] name[216,220] )[220,221] ;[221,222] }[223,224] name[226,236] .[236,237] name[237,240] ([240,241] function[241,249] ([250,251] name[251,257] ,[257,258] name[259,263] )[263,264] {[265,266] name[268,272] ([272,273] name[273,277] )[277,278] ;[278,279] }[280,281] )[281,282] ;[282,283] end=284
```

## parses: tree

```
Program[0,284] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: AssignmentExpression[0,24] operator="="
      left: MemberExpression[0,15]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,15] name="rect"
      right: Literal[18,24] value="rect" raw="\"rect\""
  body[1]: ExpressionStatement[26,152]
    expression: AssignmentExpression[26,151] operator="="
      left: MemberExpression[26,40]
        object: Identifier[26,36] name="globalThis"
        property: Identifier[37,40] name="run"
      right: FunctionExpression[43,151]
        params: Identifier[53,61] name="callback"
        body: BlockStatement[63,151]
          body: ReturnStatement[66,149]
            argument: CallExpression[73,148]
              callee: Identifier[73,81] name="callback"
              arguments[0]: Literal[82,86] raw="null"
              arguments[1]: ObjectExpression[88,147]
                properties: Property[92,144] kind="init"
                  key: Identifier[92,96] name="show"
                  value: FunctionExpression[98,144]
                    params: Identifier[108,109] name="x"
                    body: BlockStatement[111,144]
                      body: ExpressionStatement[116,140]
                        expression: CallExpression[116,139]
                          callee: MemberExpression[116,127]
                            object: Identifier[116,123] name="console"
                            property: Identifier[124,127] name="log"
                          arguments[0]: Literal[128,135] value="shown" raw="\"shown\""
                          arguments[1]: Identifier[137,138] name="x"
  body[2]: FunctionDeclaration[154,224]
    id: Identifier[163,167] name="open"
    params: Identifier[168,172] name="menu"
    body: BlockStatement[174,224]
      body[0]: VariableDeclaration[177,204] kind="var"
        declarations: VariableDeclarator[181,203]
          id: Identifier[181,185] name="rect"
          init: MemberExpression[188,203]
            object: Identifier[188,198] name="globalThis"
            property: Identifier[199,203] name="rect"
      body[1]: ExpressionStatement[206,222]
        expression: CallExpression[206,221]
          callee: MemberExpression[206,215]
            object: Identifier[206,210] name="menu"
            property: Identifier[211,215] name="show"
          arguments: Identifier[216,220] name="rect"
  body[3]: ExpressionStatement[226,283]
    expression: CallExpression[226,282]
      callee: MemberExpression[226,240]
        object: Identifier[226,236] name="globalThis"
        property: Identifier[237,240] name="run"
      arguments: FunctionExpression[241,281]
        params[0]: Identifier[251,257] name="unused"
        params[1]: Identifier[259,263] name="menu"
        body: BlockStatement[265,281]
          body: ExpressionStatement[268,279]
            expression: CallExpression[268,278]
              callee: Identifier[268,272] name="open"
              arguments: Identifier[273,277] name="menu"
```

## prints {"mode":"beautify"}: code

```
globalThis.rect = "rect";
globalThis.run = function (callback) {
  return callback(null, {
    show: function (x) {
      console.log("shown", x);
    },
  });
};

function open(menu) {
  var rect = globalThis.rect;
  menu.show(rect);
}

globalThis.run(function (unused, menu) {
  open(menu);
});
```

## prints {"mode":"minify"}: code

```
globalThis.rect="rect";globalThis.run=function(callback){return callback(null,{show:function(x){console.log("shown",x)}})};function open(menu){var rect=globalThis.rect;menu.show(rect)}globalThis.run(function(unused,menu){open(menu)});
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
globalThis.rect="rect",globalThis.run=function(callback){return callback(null,{show:function(x){console.log("shown",x)}})},globalThis.run(function(unused,menu){var rect=globalThis.rect;menu.show(rect)});
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"module"}: code

```
globalThis.rect="rect",globalThis.run=function(n){return n(null,{show:function(n){console.log("shown",n)}})},globalThis.run(function(n,l){var o=globalThis.rect;l.show(o)});
```

## prints {"mode":"copy"}: code

```
globalThis.rect = "rect";
globalThis.run = function (callback) {
	return callback(null, {
		show: function (x) {
			console.log("shown", x);
		}
	});
};

function open(menu) {
	var rect = globalThis.rect;
	menu.show(rect);
}

globalThis.run(function (unused, menu) {
	open(menu);
});

```
