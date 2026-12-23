## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,21] ,[21,22] name[23,28] )[28,29] {[30,31] name[33,41] =[42,43] name[44,52] ==/!=/===/!==[53,55] null[56,60] ?[61,62] name[63,67] :[68,69] name[70,78] ;[78,79] var[81,84] name[85,91] =[92,93] name[94,102] .[102,103] name[103,106] ([106,107] name[107,112] )[112,113] ;[113,114] while[116,121] ([122,123] name[123,129] </>/<=/>=[130,131] num[132,133] )[133,134] name[135,141] _=[142,144] name[145,153] .[153,154] name[154,157] ([157,158] num[158,159] )[159,160] ;[160,161] return[163,169] name[170,176] ;[176,177] }[178,179] name[180,187] .[187,188] name[188,191] ([191,192] name[192,195] ([195,196] null[196,200] ,[200,201] +/-[202,203] num[203,204] )[204,205] )[205,206] ;[206,207] name[208,215] .[215,216] name[216,219] ([219,220] name[220,223] ([223,224] {[224,225] name[226,232] :[232,233] num[234,235] ,[235,236] name[237,240] ([240,241] name[241,242] )[242,243] {[244,245] return[246,252] this[253,257] .[257,258] name[258,264] *[265,266] name[267,268] ;[268,269] }[270,271] }[272,273] ,[273,274] num[275,276] )[276,277] )[277,278] ;[278,279] end=280
```

## parses: tree

```
Program[0,280] sourceType="module"
  body[0]: FunctionDeclaration[0,179]
    id: Identifier[9,12] name="run"
    params[0]: Identifier[13,21] name="receiver"
    params[1]: Identifier[23,28] name="value"
    body: BlockStatement[30,179]
      body[0]: ExpressionStatement[33,79]
        expression: AssignmentExpression[33,78] operator="="
          left: Identifier[33,41] name="receiver"
          right: ConditionalExpression[44,78]
            test: BinaryExpression[44,60] operator="=="
              left: Identifier[44,52] name="receiver"
              right: Literal[56,60] raw="null"
            consequent: Identifier[63,67] name="Math"
            alternate: Identifier[70,78] name="receiver"
      body[1]: VariableDeclaration[81,114] kind="var"
        declarations: VariableDeclarator[85,113]
          id: Identifier[85,91] name="result"
          init: CallExpression[94,113]
            callee: MemberExpression[94,106]
              object: Identifier[94,102] name="receiver"
              property: Identifier[103,106] name="abs"
            arguments: Identifier[107,112] name="value"
      body[2]: WhileStatement[116,161]
        test: BinaryExpression[123,133] operator="<"
          left: Identifier[123,129] name="result"
          right: Literal[132,133] value=5 raw="5"
        body: ExpressionStatement[135,161]
          expression: AssignmentExpression[135,160] operator="+="
            left: Identifier[135,141] name="result"
            right: CallExpression[145,160]
              callee: MemberExpression[145,157]
                object: Identifier[145,153] name="receiver"
                property: Identifier[154,157] name="abs"
              arguments: Literal[158,159] value=2 raw="2"
      body[3]: ReturnStatement[163,177]
        argument: Identifier[170,176] name="result"
  body[1]: ExpressionStatement[180,207]
    expression: CallExpression[180,206]
      callee: MemberExpression[180,191]
        object: Identifier[180,187] name="console"
        property: Identifier[188,191] name="log"
      arguments: CallExpression[192,205]
        callee: Identifier[192,195] name="run"
        arguments[0]: Literal[196,200] raw="null"
        arguments[1]: UnaryExpression[202,204] prefix operator="-"
          argument: Literal[203,204] value=3 raw="3"
  body[2]: ExpressionStatement[208,279]
    expression: CallExpression[208,278]
      callee: MemberExpression[208,219]
        object: Identifier[208,215] name="console"
        property: Identifier[216,219] name="log"
      arguments: CallExpression[220,277]
        callee: Identifier[220,223] name="run"
        arguments[0]: ObjectExpression[224,273]
          properties[0]: Property[226,235] kind="init"
            key: Identifier[226,232] name="factor"
            value: Literal[234,235] value=2 raw="2"
          properties[1]: Property[237,271] method kind="init"
            key: Identifier[237,240] name="abs"
            value: FunctionExpression[240,271]
              params: Identifier[241,242] name="x"
              body: BlockStatement[244,271]
                body: ReturnStatement[246,269]
                  argument: BinaryExpression[253,268] operator="*"
                    left: MemberExpression[253,264]
                      object: ThisExpression[253,257]
                      property: Identifier[258,264] name="factor"
                    right: Identifier[267,268] name="x"
        arguments[1]: Literal[275,276] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function run(receiver, value) {
  receiver = receiver == null ? Math : receiver;
  var result = receiver.abs(value);
  while (result < 5) result += receiver.abs(2);
  return result;
}
console.log(run(null, -3));
console.log(
  run(
    {
      factor: 2,
      abs(x) {
        return this.factor * x;
      },
    },
    4
  )
);
```

## prints {"mode":"minify"}: code

```
function run(receiver,value){receiver=receiver==null?Math:receiver;var result=receiver.abs(value);while(result<5)result+=receiver.abs(2);return result}console.log(run(null,-3));console.log(run({factor:2,abs(x){return this.factor*x}},4));
```

## prints {"mode":"minify","compress":true,"mangle":false}: code

```
function run(receiver,value){receiver=receiver==null?Math:receiver;for(var result=receiver.abs(value);result<5;)result+=receiver.abs(2);return result}console.log(run(null,-3)),console.log(run({factor:2,abs(x){return this.factor*x}},4));
```

## prints {"mode":"copy"}: code

```
function run(receiver, value) {
	receiver = receiver == null ? Math : receiver;
	var result = receiver.abs(value);
	while (result < 5) result += receiver.abs(2);
	return result;
}
console.log(run(null, -3));
console.log(run({ factor: 2, abs(x) { return this.factor * x; } }, 4));

```
