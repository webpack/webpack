## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] this[19,23] .[23,24] name[24,29] =[30,31] num[32,33] ;[33,34] }[35,36] function[37,45] name[46,50] ([50,51] name[51,56] )[56,57] {[58,59] name[61,68] .[68,69] name[69,72] ([72,73] string[73,79|74,78]="pick" ,[79,80] name[81,86] )[86,87] ;[87,88] return[90,96] name[97,101] ;[101,102] }[103,104] function[105,113] name[114,118] ([118,119] name[119,123] )[123,124] {[125,126] return[128,134] new[135,138] ([139,140] ([140,141] function[141,149] ([150,151] name[151,156] )[156,157] {[158,159] return[162,168] name[169,174] ;[174,175] }[177,178] )[178,179] ([179,180] ([180,181] name[181,185] ,[185,186] name[187,191] ([191,192] string[192,198|193,197]="make" )[198,199] )[199,200] )[200,201] )[201,202] ([202,203] )[203,204] ;[204,205] }[206,207] name[208,215] .[215,216] name[216,219] ([219,220] name[220,224] ([224,225] name[225,229] )[229,230] .[230,231] name[231,236] ,[236,237] name[238,242] ([242,243] string[243,250|244,249]="again" )[250,251] ==/!=/===/!==[252,255] name[256,260] )[260,261] ;[261,262] end=263
```

## parses: tree

```
Program[0,263] sourceType="module"
  body[0]: FunctionDeclaration[0,36]
    id: Identifier[9,13] name="Made"
    body: BlockStatement[16,36]
      body: ExpressionStatement[19,34]
        expression: AssignmentExpression[19,33] operator="="
          left: MemberExpression[19,29]
            object: ThisExpression[19,23]
            property: Identifier[24,29] name="value"
          right: Literal[32,33] value=1 raw="1"
  body[1]: FunctionDeclaration[37,104]
    id: Identifier[46,50] name="pick"
    params: Identifier[51,56] name="label"
    body: BlockStatement[58,104]
      body[0]: ExpressionStatement[61,88]
        expression: CallExpression[61,87]
          callee: MemberExpression[61,72]
            object: Identifier[61,68] name="console"
            property: Identifier[69,72] name="log"
          arguments[0]: Literal[73,79] value="pick" raw="\"pick\""
          arguments[1]: Identifier[81,86] name="label"
      body[1]: ReturnStatement[90,102]
        argument: Identifier[97,101] name="Made"
  body[2]: FunctionDeclaration[105,207]
    id: Identifier[114,118] name="make"
    params: Identifier[119,123] name="skip"
    body: BlockStatement[125,207]
      body: ReturnStatement[128,205]
        argument: NewExpression[135,204]
          callee: CallExpression[140,201]
            callee: FunctionExpression[141,178]
              params: Identifier[151,156] name="value"
              body: BlockStatement[158,178]
                body: ReturnStatement[162,175]
                  argument: Identifier[169,174] name="value"
            arguments: SequenceExpression[181,199]
              expressions[0]: Identifier[181,185] name="skip"
              expressions[1]: CallExpression[187,199]
                callee: Identifier[187,191] name="pick"
                arguments: Literal[192,198] value="make" raw="\"make\""
  body[3]: ExpressionStatement[208,262]
    expression: CallExpression[208,261]
      callee: MemberExpression[208,219]
        object: Identifier[208,215] name="console"
        property: Identifier[216,219] name="log"
      arguments[0]: MemberExpression[220,236]
        object: CallExpression[220,230]
          callee: Identifier[220,224] name="make"
          arguments: Identifier[225,229] name="pick"
        property: Identifier[231,236] name="value"
      arguments[1]: BinaryExpression[238,260] operator="==="
        left: CallExpression[238,251]
          callee: Identifier[238,242] name="pick"
          arguments: Literal[243,250] value="again" raw="\"again\""
        right: Identifier[256,260] name="Made"
```

## prints {"mode":"beautify"}: code

```
function Made() {
  this.value = 1;
}
function pick(label) {
  console.log("pick", label);
  return Made;
}
function make(skip) {
  return new (
    function (value) {
      return value;
    }((skip, pick("make")))
  )();
}
console.log(make(pick).value, pick("again") === Made);
```

## prints {"mode":"minify"}: code

```
function Made(){this.value=1}function pick(label){console.log("pick",label);return Made}function make(skip){return new(function(value){return value}((skip,pick("make"))))}console.log(make(pick).value,pick("again")===Made);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function Made(){this.value=1}function pick(label){return console.log("pick",label),Made}console.log(function(skip){return new(pick("make"))}(pick).value,pick("again")===Made);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function Made(){this.value=1}function pick(label){return console.log("pick",label),Made}function make(skip){return new(pick("make"))}console.log(make(pick).value,pick("again")===Made);
```

## prints {"mode":"copy"}: code

```
function Made() {
	this.value = 1;
}
function pick(label) {
	console.log("pick", label);
	return Made;
}
function make(skip) {
	return new ((function (value) {
		return value;
	})((skip, pick("make"))))();
}
console.log(make(pick).value, pick("again") === Made);

```
