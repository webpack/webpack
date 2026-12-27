## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] name[26,33] .[33,34] name[34,37] ([37,38] name[38,43] )[43,44] ;[44,45] }[46,47] var[48,51] name[52,60] =[61,62] {[63,64] name[66,69] name[70,73] ([73,74] )[74,75] {[76,77] name[80,86] ([86,87] string[87,95|88,94]="callee" )[95,96] ;[96,97] return[100,106] name[107,113] ;[113,114] }[116,117] }[118,119] ;[119,120] name[121,129] .[129,130] name[130,133] ([133,134] ([134,135] name[135,141] ([141,142] string[142,149|143,148]="input" )[149,150] ,[150,151] num[152,153] )[153,154] )[154,155] ;[155,156] try[157,160] {[161,162] ([164,165] name[165,170] =>[171,173] name[174,180] ([180,181] name[181,186] )[186,187] )[187,188] ([188,189] ([189,190] name[190,196] ([196,197] string[197,204|198,203]="first" )[204,205] ,[205,206] name[207,214] ([214,215] )[215,216] ,[216,217] num[218,219] )[219,220] )[220,221] ;[221,222] }[223,224] catch[225,230] {[231,232] name[234,240] ([240,241] string[241,248|242,247]="threw" )[248,249] ;[249,250] }[251,252] end=253
```

## parses: tree

```
Program[0,253] sourceType="module"
  body[0]: FunctionDeclaration[0,47]
    id: Identifier[9,15] name="record"
    params: Identifier[16,21] name="input"
    body: BlockStatement[23,47]
      body: ExpressionStatement[26,45]
        expression: CallExpression[26,44]
          callee: MemberExpression[26,37]
            object: Identifier[26,33] name="console"
            property: Identifier[34,37] name="log"
          arguments: Identifier[38,43] name="input"
  body[1]: VariableDeclaration[48,120] kind="var"
    declarations: VariableDeclarator[52,119]
      id: Identifier[52,60] name="receiver"
      init: ObjectExpression[63,119]
        properties: Property[66,117] kind="get"
          key: Identifier[70,73] name="run"
          value: FunctionExpression[73,117]
            body: BlockStatement[76,117]
              body[0]: ExpressionStatement[80,97]
                expression: CallExpression[80,96]
                  callee: Identifier[80,86] name="record"
                  arguments: Literal[87,95] value="callee" raw="\"callee\""
              body[1]: ReturnStatement[100,114]
                argument: Identifier[107,113] name="record"
  body[2]: ExpressionStatement[121,156]
    expression: CallExpression[121,155]
      callee: MemberExpression[121,133]
        object: Identifier[121,129] name="receiver"
        property: Identifier[130,133] name="run"
      arguments: SequenceExpression[135,153]
        expressions[0]: CallExpression[135,150]
          callee: Identifier[135,141] name="record"
          arguments: Literal[142,149] value="input" raw="\"input\""
        expressions[1]: Literal[152,153] value=1 raw="1"
  body[3]: TryStatement[157,252]
    block: BlockStatement[161,224]
      body: ExpressionStatement[164,222]
        expression: CallExpression[164,221]
          callee: ArrowFunctionExpression[165,187] expression
            params: Identifier[165,170] name="value"
            body: CallExpression[174,187]
              callee: Identifier[174,180] name="record"
              arguments: Identifier[181,186] name="value"
          arguments: SequenceExpression[190,219]
            expressions[0]: CallExpression[190,205]
              callee: Identifier[190,196] name="record"
              arguments: Literal[197,204] value="first" raw="\"first\""
            expressions[1]: CallExpression[207,216]
              callee: Identifier[207,214] name="missing"
            expressions[2]: Literal[218,219] value=2 raw="2"
    handler: CatchClause[225,252]
      body: BlockStatement[231,252]
        body: ExpressionStatement[234,250]
          expression: CallExpression[234,249]
            callee: Identifier[234,240] name="record"
            arguments: Literal[241,248] value="threw" raw="\"threw\""
```

## prints {"mode":"beautify"}: code

```
function record(input) {
  console.log(input);
}
var receiver = {
  get run() {
    record("callee");
    return record;
  },
};
receiver.run((record("input"), 1));
try {
  ((value) => record(value))((record("first"), missing(), 2));
} catch {
  record("threw");
}
```

## prints {"mode":"minify"}: code

```
function record(input){console.log(input)}var receiver={get run(){record("callee");return record}};receiver.run((record("input"),1));try{(value=>record(value))((record("first"),missing(),2))}catch{record("threw")}
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
function record(r){console.log(r)}var receiver={get run(){return record("callee"),record}};receiver.run((record("input"),1));try{record("first"),missing(),record(2)}catch{record("threw")}
```

## prints {"mode":"copy"}: code

```
function record(input) {
	console.log(input);
}
var receiver = {
	get run() {
		record("callee");
		return record;
	}
};
receiver.run((record("input"), 1));
try {
	(value => record(value))((record("first"), missing(), 2));
} catch {
	record("threw");
}

```
