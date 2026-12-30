## tokenizes: tokens

```
comment[0,63|2,63|0,2]// const[64,69] name[70,77] =[78,79] [[80,81] ][81,82] ;[82,83] function[85,93] name[94,100] ([100,101] name[101,106] ,[106,107] name[108,112] )[112,113] {[114,115] var[117,120] name[121,123] ;[123,124] if[126,128] ([129,130] !/~[130,131] name[131,136] .[136,137] name[137,142] )[142,143] {[144,145] return[148,154] false[155,160] ;[160,161] }[163,164] ([166,167] name[167,169] =[170,171] name[172,177] .[177,178] name[178,184] )[184,185] ==/!=/===/!==[186,189] null[190,194] ||[195,197] name[198,200] ==/!=/===/!==[201,204] void[205,209] num[210,211] ?[212,213] void[214,218] num[219,220] :[221,222] name[223,225] .[225,226] name[226,232] ([232,233] name[233,237] )[237,238] ;[238,239] return[241,247] true[248,252] ;[252,253] }[254,255] name[257,264] .[264,265] name[265,268] ([268,269] name[269,275] ([275,276] {[276,277] name[278,283] :[283,284] true[285,289] ,[289,290] name[291,297] :[297,298] {[299,300] name[301,307] :[307,308] ([309,310] name[310,311] )[311,312] =>[313,315] name[316,323] .[323,324] name[324,328] ([328,329] name[329,330] )[330,331] }[332,333] }[334,335] ,[335,336] string[337,343|338,342]="body" )[343,344] ,[344,345] name[346,353] )[353,354] ;[354,355] end=356
```

## parses: tree

```
Program[0,356] sourceType="module"
  body[0]: VariableDeclaration[64,83] kind="const"
    declarations: VariableDeclarator[70,82]
      id: Identifier[70,77] name="removed"
      init: ArrayExpression[80,82]
  body[1]: FunctionDeclaration[85,255]
    id: Identifier[94,100] name="detach"
    params[0]: Identifier[101,106] name="world"
    params[1]: Identifier[108,112] name="body"
    body: BlockStatement[114,255]
      body[0]: VariableDeclaration[117,124] kind="var"
        declarations: VariableDeclarator[121,123]
          id: Identifier[121,123] name="_a"
      body[1]: IfStatement[126,164]
        test: UnaryExpression[130,142] prefix operator="!"
          argument: MemberExpression[131,142]
            object: Identifier[131,136] name="world"
            property: Identifier[137,142] name="added"
        consequent: BlockStatement[144,164]
          body: ReturnStatement[148,161]
            argument: Literal[155,160] value=false raw="false"
      body[2]: ExpressionStatement[166,239]
        expression: ConditionalExpression[166,238]
          test: LogicalExpression[166,211] operator="||"
            left: BinaryExpression[166,194] operator="==="
              left: AssignmentExpression[167,184] operator="="
                left: Identifier[167,169] name="_a"
                right: MemberExpression[172,184]
                  object: Identifier[172,177] name="world"
                  property: Identifier[178,184] name="native"
              right: Literal[190,194] raw="null"
            right: BinaryExpression[198,211] operator="==="
              left: Identifier[198,200] name="_a"
              right: UnaryExpression[205,211] prefix operator="void"
                argument: Literal[210,211] value=0 raw="0"
          consequent: UnaryExpression[214,220] prefix operator="void"
            argument: Literal[219,220] value=0 raw="0"
          alternate: CallExpression[223,238]
            callee: MemberExpression[223,232]
              object: Identifier[223,225] name="_a"
              property: Identifier[226,232] name="remove"
            arguments: Identifier[233,237] name="body"
      body[3]: ReturnStatement[241,253]
        argument: Literal[248,252] value=true raw="true"
  body[2]: ExpressionStatement[257,355]
    expression: CallExpression[257,354]
      callee: MemberExpression[257,268]
        object: Identifier[257,264] name="console"
        property: Identifier[265,268] name="log"
      arguments[0]: CallExpression[269,344]
        callee: Identifier[269,275] name="detach"
        arguments[0]: ObjectExpression[276,335]
          properties[0]: Property[278,289] kind="init"
            key: Identifier[278,283] name="added"
            value: Literal[285,289] value=true raw="true"
          properties[1]: Property[291,333] kind="init"
            key: Identifier[291,297] name="native"
            value: ObjectExpression[299,333]
              properties: Property[301,331] kind="init"
                key: Identifier[301,307] name="remove"
                value: ArrowFunctionExpression[309,331] expression
                  params: Identifier[310,311] name="b"
                  body: CallExpression[316,331]
                    callee: MemberExpression[316,328]
                      object: Identifier[316,323] name="removed"
                      property: Identifier[324,328] name="push"
                    arguments: Identifier[329,330] name="b"
        arguments[1]: Literal[337,343] value="body" raw="\"body\""
      arguments[1]: Identifier[346,353] name="removed"
```

## prints {"mode":"beautify"}: code

```
const removed = [];

function detach(world, body) {
  var _a;
  if (!world.added) {
    return false;
  }
  (_a = world.native) === null || _a === void 0 ? void 0 : _a.remove(body);
  return true;
}

console.log(
  detach({ added: true, native: { remove: (b) => removed.push(b) } }, "body"),
  removed
);
```

## prints {"mode":"minify"}: code

```
const removed=[];function detach(world,body){var _a;if(!world.added){return false}(_a=world.native)===null||_a===void 0?void 0:_a.remove(body);return true}console.log(detach({added:true,native:{remove:b=>removed.push(b)}},"body"),removed);
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020},"module":true}: code

```
let e=[];console.log(function(e){return!!e.added&&(e.native?.remove(`body`),!0)}({added:!0,native:{remove:o=>e.push(o)}}),e);
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"passes":2},"mangle":false,"module":true}: code

```
let removed=[];console.log(function(world){return!!world.added&&(world.native?.remove(`body`),!0)}({added:!0,native:{remove:b=>removed.push(b)}}),removed);
```

## prints {"mode":"minify","ecma":2015,"compress":{"ecma":2015},"module":true}: code

```
let e=[];console.log(function(e){var d;return!!e.added&&((d=e.native)==null||d.remove(`body`),!0)}({added:!0,native:{remove:o=>e.push(o)}}),e);
```

## prints {"mode":"copy"}: code

```
// webpack#24674: the one call of `detach` is written in place.
const removed = [];

function detach(world, body) {
	var _a;
	if (!world.added) {
		return false;
	}
	(_a = world.native) === null || _a === void 0 ? void 0 : _a.remove(body);
	return true;
}

console.log(detach({ added: true, native: { remove: (b) => removed.push(b) } }, "body"), removed);

```
