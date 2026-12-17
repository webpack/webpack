## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] name[14,20] .[20,21] name[21,35] ([35,36] name[36,44] .[44,45] name[45,54] ,[54,55] string[56,59|57,58]="x" ,[59,60] {[61,62] name[64,76] :[76,77] true[78,82] ,[82,83] name[85,88] :[88,89] function[90,98] ([99,100] )[100,101] {[102,103] name[106,110] ++/--[110,112] ;[112,113] return[116,122] function[123,131] ([132,133] )[133,134] {[135,136] name[140,144] _=[145,147] num[148,150] ;[150,151] }[154,155] ;[155,156] }[158,159] }[160,161] )[161,162] ;[162,163] ([164,165] function[165,173] ([174,175] )[175,176] {[177,178] }[178,179] )[179,180] ?.[180,182] name[182,183] ;[183,184] ([185,186] function[186,194] ([195,196] )[196,197] {[198,199] }[199,200] )[200,201] .[201,202] name[202,203] ?.[203,205] ([205,206] )[206,207] ;[207,208] ([209,210] ([210,211] )[211,212] =>[213,215] num[216,217] )[217,218] ?.[218,220] name[220,221] ;[221,222] ([223,224] class[224,229] {[230,231] }[231,232] )[232,233] ?.[233,235] name[235,236] ;[236,237] ([238,239] {[239,240] name[242,245] name[246,247] ([247,248] )[248,249] {[250,251] name[254,258] _=[259,261] num[262,265] ;[265,266] }[268,269] }[270,271] )[271,272] ?.[272,274] name[274,275] ;[275,276] null[277,281] ?.[281,283] name[283,284] ;[284,285] ([286,287] void[287,291] num[292,293] )[293,294] ?.[294,296] name[296,297] ;[297,298] name[299,306] .[306,307] name[307,310] ([310,311] name[311,315] )[315,316] ;[316,317] delete[318,324] name[325,333] .[333,334] name[334,343] .[343,344] name[344,345] ;[345,346] end=347
```

## parses: tree

```
Program[0,347] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="hits"
      init: Literal[11,12] value=0 raw="0"
  body[1]: ExpressionStatement[14,163]
    expression: CallExpression[14,162]
      callee: MemberExpression[14,35]
        object: Identifier[14,20] name="Object"
        property: Identifier[21,35] name="defineProperty"
      arguments[0]: MemberExpression[36,54]
        object: Identifier[36,44] name="Function"
        property: Identifier[45,54] name="prototype"
      arguments[1]: Literal[56,59] value="x" raw="\"x\""
      arguments[2]: ObjectExpression[61,161]
        properties[0]: Property[64,82] kind="init"
          key: Identifier[64,76] name="configurable"
          value: Literal[78,82] value=true raw="true"
        properties[1]: Property[85,159] kind="init"
          key: Identifier[85,88] name="get"
          value: FunctionExpression[90,159]
            body: BlockStatement[102,159]
              body[0]: ExpressionStatement[106,113]
                expression: UpdateExpression[106,112] operator="++"
                  argument: Identifier[106,110] name="hits"
              body[1]: ReturnStatement[116,156]
                argument: FunctionExpression[123,155]
                  body: BlockStatement[135,155]
                    body: ExpressionStatement[140,151]
                      expression: AssignmentExpression[140,150] operator="+="
                        left: Identifier[140,144] name="hits"
                        right: Literal[148,150] value=10 raw="10"
  body[2]: ExpressionStatement[164,184]
    expression: ChainExpression[164,183]
      expression: MemberExpression[164,183] optional
        object: FunctionExpression[165,179]
          body: BlockStatement[177,179]
        property: Identifier[182,183] name="x"
  body[3]: ExpressionStatement[185,208]
    expression: ChainExpression[185,207]
      expression: CallExpression[185,207] optional
        callee: MemberExpression[185,203]
          object: FunctionExpression[186,200]
            body: BlockStatement[198,200]
          property: Identifier[202,203] name="x"
  body[4]: ExpressionStatement[209,222]
    expression: ChainExpression[209,221]
      expression: MemberExpression[209,221] optional
        object: ArrowFunctionExpression[210,217] expression
          body: Literal[216,217] value=1 raw="1"
        property: Identifier[220,221] name="x"
  body[5]: ExpressionStatement[223,237]
    expression: ChainExpression[223,236]
      expression: MemberExpression[223,236] optional
        object: ClassExpression[224,232]
          body: ClassBody[230,232]
        property: Identifier[235,236] name="x"
  body[6]: ExpressionStatement[238,276]
    expression: ChainExpression[238,275]
      expression: MemberExpression[238,275] optional
        object: ObjectExpression[239,271]
          properties: Property[242,269] kind="get"
            key: Identifier[246,247] name="y"
            value: FunctionExpression[247,269]
              body: BlockStatement[250,269]
                body: ExpressionStatement[254,266]
                  expression: AssignmentExpression[254,265] operator="+="
                    left: Identifier[254,258] name="hits"
                    right: Literal[262,265] value=100 raw="100"
        property: Identifier[274,275] name="y"
  body[7]: ExpressionStatement[277,285]
    expression: ChainExpression[277,284]
      expression: MemberExpression[277,284] optional
        object: Literal[277,281] raw="null"
        property: Identifier[283,284] name="x"
  body[8]: ExpressionStatement[286,298]
    expression: ChainExpression[286,297]
      expression: MemberExpression[286,297] optional
        object: UnaryExpression[287,293] prefix operator="void"
          argument: Literal[292,293] value=0 raw="0"
        property: Identifier[296,297] name="x"
  body[9]: ExpressionStatement[299,317]
    expression: CallExpression[299,316]
      callee: MemberExpression[299,310]
        object: Identifier[299,306] name="console"
        property: Identifier[307,310] name="log"
      arguments: Identifier[311,315] name="hits"
  body[10]: ExpressionStatement[318,346]
    expression: UnaryExpression[318,345] prefix operator="delete"
      argument: MemberExpression[325,345]
        object: MemberExpression[325,343]
          object: Identifier[325,333] name="Function"
          property: Identifier[334,343] name="prototype"
        property: Identifier[344,345] name="x"
```

## prints {"mode":"beautify"}: code

```
var hits = 0;
Object.defineProperty(
  Function.prototype,
  "x",
  {
    configurable: true,
    get: function () {
      hits++;
      return function () {
        hits += 10;
      };
    },
  }
);
(function () {})?.x;
(function () {}).x?.();
(() => 1)?.x;
(class {})?.x;
(
  {
    get y() {
      hits += 100;
    }
  }
)?.y;
null?.x;
(void 0)?.x;
console.log(hits);
delete Function.prototype.x;
```

## prints {"mode":"minify"}: code

```
var hits=0;Object.defineProperty(Function.prototype,"x",{configurable:true,get:function(){hits++;return function(){hits+=10}}});(function(){})?.x;(function(){}).x?.();(()=>1)?.x;(class{})?.x;({get y(){hits+=100}})?.y;null?.x;(void 0)?.x;console.log(hits);delete Function.prototype.x;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var hits=0;Object.defineProperty(Function.prototype,"x",{configurable:!0,get:function(){return hits++,function(){hits+=10}}}),function(){}.x,function(){}.x?.(),(()=>1).x,class{}.x,{get y(){hits+=100}}.y,console.log(hits),delete Function.prototype.x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var hits=0;Object.defineProperty(Function.prototype,"x",{configurable:!0,get:function(){return hits++,function(){hits+=10}}}),function(){}.x,function(){}.x?.(),(()=>1).x,class{}.x,{get y(){hits+=100}}.y,console.log(hits),delete Function.prototype.x;
```

## prints {"mode":"copy"}: code

```
var hits = 0;
Object.defineProperty(Function.prototype, "x", {
	configurable: true,
	get: function () {
		hits++;
		return function () {
			hits += 10;
		};
	}
});
(function () {})?.x;
(function () {}).x?.();
(() => 1)?.x;
(class {})?.x;
({
	get y() {
		hits += 100;
	}
})?.y;
null?.x;
(void 0)?.x;
console.log(hits);
delete Function.prototype.x;

```
