## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] name[15,21] .[21,22] name[22,36] ([36,37] name[37,47] ,[47,48] string[49,56|50,55]="value" ,[56,57] {[58,59] name[61,64] ([64,65] )[65,66] {[67,68] return[71,77] ++/--[78,80] name[80,85] ;[85,86] }[88,89] ,[89,90] name[92,95] ([95,96] name[96,100] )[100,101] {[102,103] name[106,113] .[113,114] name[114,117] ([117,118] name[118,122] )[122,123] ;[123,124] }[126,127] }[128,129] )[129,130] ;[130,131] function[132,140] name[141,145] ([145,146] name[146,150] )[150,151] {[152,153] name[155,160] =[161,162] name[163,167] ;[167,168] if[170,172] ([173,174] name[174,179] )[179,180] return[181,187] name[188,193] ;[193,194] return[196,202] num[203,204] ;[204,205] }[206,207] function[208,216] name[217,221] ([221,222] name[222,226] )[226,227] {[228,229] name[231,236] =[237,238] name[239,243] ;[243,244] if[246,248] ([249,250] name[250,255] )[255,256] throw[257,262] name[263,268] ;[268,269] throw[271,276] num[277,278] ;[278,279] }[280,281] name[282,289] .[289,290] name[290,293] ([293,294] name[294,298] ([298,299] num[299,300] )[300,301] )[301,302] ;[302,303] try[304,307] {[308,309] name[311,315] ([315,316] num[316,317] )[317,318] ;[318,319] }[320,321] catch[322,327] ([328,329] name[329,334] )[334,335] {[336,337] name[339,346] .[346,347] name[347,350] ([350,351] name[351,356] )[356,357] ;[357,358] }[359,360] end=361
```

## parses: tree

```
Program[0,361] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="reads"
      init: Literal[12,13] value=0 raw="0"
  body[1]: ExpressionStatement[15,131]
    expression: CallExpression[15,130]
      callee: MemberExpression[15,36]
        object: Identifier[15,21] name="Object"
        property: Identifier[22,36] name="defineProperty"
      arguments[0]: Identifier[37,47] name="globalThis"
      arguments[1]: Literal[49,56] value="value" raw="\"value\""
      arguments[2]: ObjectExpression[58,129]
        properties[0]: Property[61,89] method kind="init"
          key: Identifier[61,64] name="get"
          value: FunctionExpression[64,89]
            body: BlockStatement[67,89]
              body: ReturnStatement[71,86]
                argument: UpdateExpression[78,85] prefix operator="++"
                  argument: Identifier[80,85] name="reads"
        properties[1]: Property[92,127] method kind="init"
          key: Identifier[92,95] name="set"
          value: FunctionExpression[95,127]
            params: Identifier[96,100] name="next"
            body: BlockStatement[102,127]
              body: ExpressionStatement[106,124]
                expression: CallExpression[106,123]
                  callee: MemberExpression[106,117]
                    object: Identifier[106,113] name="console"
                    property: Identifier[114,117] name="log"
                  arguments: Identifier[118,122] name="next"
  body[2]: FunctionDeclaration[132,207]
    id: Identifier[141,145] name="read"
    params: Identifier[146,150] name="next"
    body: BlockStatement[152,207]
      body[0]: ExpressionStatement[155,168]
        expression: AssignmentExpression[155,167] operator="="
          left: Identifier[155,160] name="value"
          right: Identifier[163,167] name="next"
      body[1]: IfStatement[170,194]
        test: Identifier[174,179] name="value"
        consequent: ReturnStatement[181,194]
          argument: Identifier[188,193] name="value"
      body[2]: ReturnStatement[196,205]
        argument: Literal[203,204] value=0 raw="0"
  body[3]: FunctionDeclaration[208,281]
    id: Identifier[217,221] name="fail"
    params: Identifier[222,226] name="next"
    body: BlockStatement[228,281]
      body[0]: ExpressionStatement[231,244]
        expression: AssignmentExpression[231,243] operator="="
          left: Identifier[231,236] name="value"
          right: Identifier[239,243] name="next"
      body[1]: IfStatement[246,269]
        test: Identifier[250,255] name="value"
        consequent: ThrowStatement[257,269]
          argument: Identifier[263,268] name="value"
      body[2]: ThrowStatement[271,279]
        argument: Literal[277,278] value=0 raw="0"
  body[4]: ExpressionStatement[282,303]
    expression: CallExpression[282,302]
      callee: MemberExpression[282,293]
        object: Identifier[282,289] name="console"
        property: Identifier[290,293] name="log"
      arguments: CallExpression[294,301]
        callee: Identifier[294,298] name="read"
        arguments: Literal[299,300] value=1 raw="1"
  body[5]: TryStatement[304,360]
    block: BlockStatement[308,321]
      body: ExpressionStatement[311,319]
        expression: CallExpression[311,318]
          callee: Identifier[311,315] name="fail"
          arguments: Literal[316,317] value=1 raw="1"
    handler: CatchClause[322,360]
      param: Identifier[329,334] name="error"
      body: BlockStatement[336,360]
        body: ExpressionStatement[339,358]
          expression: CallExpression[339,357]
            callee: MemberExpression[339,350]
              object: Identifier[339,346] name="console"
              property: Identifier[347,350] name="log"
            arguments: Identifier[351,356] name="error"
```

## prints {"mode":"beautify"}: code

```
let reads = 0;
Object.defineProperty(
  globalThis,
  "value",
  {
    get() {
      return ++reads;
    },
    set(next) {
      console.log(next);
    },
  }
);
function read(next) {
  value = next;
  if (value) return value;
  return 0;
}
function fail(next) {
  value = next;
  if (value) throw value;
  throw 0;
}
console.log(read(1));
try {
  fail(1);
} catch (error) {
  console.log(error);
}
```

## prints {"mode":"minify"}: code

```
let reads=0;Object.defineProperty(globalThis,"value",{get(){return++reads},set(next){console.log(next)}});function read(next){value=next;if(value)return value;return 0}function fail(next){value=next;if(value)throw value;throw 0}console.log(read(1));try{fail(1)}catch(error){console.log(error)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
let reads=0;Object.defineProperty(globalThis,"value",{get(){return++reads},set(next){console.log(next)}});function read(next){return value=next,value?value:0}function fail(next){value=next;throw value?value:0}console.log(read(1));try{fail(1)}catch(error){console.log(error)}
```

## prints {"mode":"copy"}: code

```
let reads = 0;
Object.defineProperty(globalThis, "value", {
	get() {
		return ++reads;
	},
	set(next) {
		console.log(next);
	}
});
function read(next) {
	value = next;
	if (value) return value;
	return 0;
}
function fail(next) {
	value = next;
	if (value) throw value;
	throw 0;
}
console.log(read(1));
try {
	fail(1);
} catch (error) {
	console.log(error);
}

```
