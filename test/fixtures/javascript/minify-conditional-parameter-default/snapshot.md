## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] return[19,25] name[26,33] .[33,34] name[34,37] ([37,38] string[38,44|39,43]="test" )[44,45] ;[45,46] }[47,48] function[49,57] name[58,61] ([61,62] name[62,67] =[68,69] ([70,71] ([71,72] )[72,73] =>[74,76] name[77,81] ([81,82] )[82,83] ?[84,85] name[86,92] .[92,93] name[93,97] =[98,99] num[100,101] :[102,103] name[104,110] .[110,111] name[111,115] =[116,117] num[118,119] )[119,120] ([120,121] )[121,122] ,[122,123] name[124,130] )[130,131] {[132,133] return[135,141] name[142,147] ;[147,148] }[149,150] name[151,158] .[158,159] name[159,162] ([162,163] name[163,166] ([166,167] num[167,168] ,[168,169] {[170,171] }[171,172] )[172,173] )[173,174] ;[174,175] try[176,179] {[180,181] name[183,186] ([186,187] name[187,196] ,[196,197] {[198,199] }[199,200] )[200,201] ;[201,202] }[203,204] catch[205,210] ([211,212] name[212,217] )[217,218] {[219,220] name[222,229] .[229,230] name[230,233] ([233,234] name[234,239] .[239,240] name[240,244] )[244,245] ;[245,246] }[247,248] end=249
```

## parses: tree

```
Program[0,249] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,13] name="test"
    body: BlockStatement[16,48]
      body: ReturnStatement[19,46]
        argument: CallExpression[26,45]
          callee: MemberExpression[26,37]
            object: Identifier[26,33] name="console"
            property: Identifier[34,37] name="log"
          arguments: Literal[38,44] value="test" raw="\"test\""
  body[1]: FunctionDeclaration[49,150]
    id: Identifier[58,61] name="set"
    params[0]: AssignmentPattern[62,122]
      left: Identifier[62,67] name="value"
      right: CallExpression[70,122]
        callee: ArrowFunctionExpression[71,119] expression
          body: ConditionalExpression[77,119]
            test: CallExpression[77,83]
              callee: Identifier[77,81] name="test"
            consequent: AssignmentExpression[86,101] operator="="
              left: MemberExpression[86,97]
                object: Identifier[86,92] name="target"
                property: Identifier[93,97] name="mode"
              right: Literal[100,101] value=1 raw="1"
            alternate: AssignmentExpression[104,119] operator="="
              left: MemberExpression[104,115]
                object: Identifier[104,110] name="target"
                property: Identifier[111,115] name="mode"
              right: Literal[118,119] value=2 raw="2"
    params[1]: Identifier[124,130] name="target"
    body: BlockStatement[132,150]
      body: ReturnStatement[135,148]
        argument: Identifier[142,147] name="value"
  body[2]: ExpressionStatement[151,175]
    expression: CallExpression[151,174]
      callee: MemberExpression[151,162]
        object: Identifier[151,158] name="console"
        property: Identifier[159,162] name="log"
      arguments: CallExpression[163,173]
        callee: Identifier[163,166] name="set"
        arguments[0]: Literal[167,168] value=3 raw="3"
        arguments[1]: ObjectExpression[170,172]
  body[3]: TryStatement[176,248]
    block: BlockStatement[180,204]
      body: ExpressionStatement[183,202]
        expression: CallExpression[183,201]
          callee: Identifier[183,186] name="set"
          arguments[0]: Identifier[187,196] name="undefined"
          arguments[1]: ObjectExpression[198,200]
    handler: CatchClause[205,248]
      param: Identifier[212,217] name="error"
      body: BlockStatement[219,248]
        body: ExpressionStatement[222,246]
          expression: CallExpression[222,245]
            callee: MemberExpression[222,233]
              object: Identifier[222,229] name="console"
              property: Identifier[230,233] name="log"
            arguments: MemberExpression[234,244]
              object: Identifier[234,239] name="error"
              property: Identifier[240,244] name="name"
```

## prints {"mode":"beautify"}: code

```
function test() {
  return console.log("test");
}
function set(
  value = (() => test() ? target.mode = 1 : target.mode = 2)(),
  target
) {
  return value;
}
console.log(set(3, {}));
try {
  set(undefined, {});
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function test(){return console.log("test")}function set(value=(()=>test()?target.mode=1:target.mode=2)(),target){return value}console.log(set(3,{}));try{set(undefined,{})}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function test(){return console.log(`test`)}function set(value=(test()?target.mode=1:target.mode=2),target){return value}console.log(set(3,{}));try{set(void 0,{})}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
function test() {
	return console.log("test");
}
function set(value = (() => test() ? target.mode = 1 : target.mode = 2)(), target) {
	return value;
}
console.log(set(3, {}));
try {
	set(undefined, {});
} catch (error) {
	console.log(error.name);
}

```
