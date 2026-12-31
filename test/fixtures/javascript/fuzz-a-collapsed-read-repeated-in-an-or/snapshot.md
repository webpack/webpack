## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] ([13,14] name[14,16] )[16,17] =>[18,20] name[21,23] ([23,24] num[24,25] )[25,26] ;[26,27] function[28,36] name[37,42] ([42,43] name[43,47] )[47,48] {[49,50] var[52,55] name[56,61] =[62,63] name[64,68] ([68,69] ([69,70] )[70,71] =>[72,74] ([75,76] name[76,80] ?[81,82] null[83,87] :[88,89] name[90,96] ([96,97] name[97,101] )[101,102] )[102,103] )[103,104] ;[104,105] return[107,113] name[114,120] ([120,121] name[121,126] ||[127,129] name[130,135] )[135,136] ;[136,137] }[138,139] function[140,148] name[149,153] ([153,154] )[154,155] {[156,157] var[159,162] name[163,168] =[169,170] name[171,175] ([175,176] ([176,177] )[177,178] =>[179,181] name[182,189] .[189,190] name[190,193] ([193,194] string[194,200|195,199]="once" )[200,201] )[201,202] ;[202,203] return[205,211] name[212,217] ||[218,220] name[221,226] ;[226,227] }[228,229] function[230,238] name[239,245] ([245,246] )[246,247] {[248,249] var[251,254] name[255,260] =[261,262] name[263,267] .[267,268] name[268,272] ([272,273] null[273,277] ,[277,278] ([279,280] )[280,281] =>[282,284] string[285,292|286,291]="bound" )[292,293] ;[293,294] return[296,302] ([303,304] name[304,309] &&[310,312] name[313,318] )[318,319] ([319,320] )[320,321] ;[321,322] }[323,324] name[325,332] .[332,333] name[333,336] ([336,337] name[337,342] ([342,343] null[343,347] )[347,348] ,[348,349] name[350,354] ([354,355] )[355,356] ,[356,357] name[358,362] ([362,363] )[363,364] ,[364,365] name[366,372] ([372,373] )[373,374] )[374,375] ;[375,376] end=377
```

## parses: tree

```
Program[0,377] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: Identifier[6,10] name="call"
      init: ArrowFunctionExpression[13,26] expression
        params: Identifier[14,16] name="fn"
        body: CallExpression[21,26]
          callee: Identifier[21,23] name="fn"
          arguments: Literal[24,25] value=1 raw="1"
  body[1]: FunctionDeclaration[28,139]
    id: Identifier[37,42] name="first"
    params: Identifier[43,47] name="item"
    body: BlockStatement[49,139]
      body[0]: VariableDeclaration[52,105] kind="var"
        declarations: VariableDeclarator[56,104]
          id: Identifier[56,61] name="value"
          init: CallExpression[64,104]
            callee: Identifier[64,68] name="call"
            arguments: ArrowFunctionExpression[69,103] expression
              body: ConditionalExpression[76,102]
                test: Identifier[76,80] name="item"
                consequent: Literal[83,87] raw="null"
                alternate: CallExpression[90,102]
                  callee: Identifier[90,96] name="String"
                  arguments: Identifier[97,101] name="item"
      body[1]: ReturnStatement[107,137]
        argument: CallExpression[114,136]
          callee: Identifier[114,120] name="String"
          arguments: LogicalExpression[121,135] operator="||"
            left: Identifier[121,126] name="value"
            right: Identifier[130,135] name="value"
  body[2]: FunctionDeclaration[140,229]
    id: Identifier[149,153] name="once"
    body: BlockStatement[156,229]
      body[0]: VariableDeclaration[159,203] kind="var"
        declarations: VariableDeclarator[163,202]
          id: Identifier[163,168] name="value"
          init: CallExpression[171,202]
            callee: Identifier[171,175] name="call"
            arguments: ArrowFunctionExpression[176,201] expression
              body: CallExpression[182,201]
                callee: MemberExpression[182,193]
                  object: Identifier[182,189] name="console"
                  property: Identifier[190,193] name="log"
                arguments: Literal[194,200] value="once" raw="\"once\""
      body[1]: ReturnStatement[205,227]
        argument: LogicalExpression[212,226] operator="||"
          left: Identifier[212,217] name="value"
          right: Identifier[221,226] name="value"
  body[3]: FunctionDeclaration[230,324]
    id: Identifier[239,245] name="method"
    body: BlockStatement[248,324]
      body[0]: VariableDeclaration[251,294] kind="var"
        declarations: VariableDeclarator[255,293]
          id: Identifier[255,260] name="value"
          init: CallExpression[263,293]
            callee: MemberExpression[263,272]
              object: Identifier[263,267] name="call"
              property: Identifier[268,272] name="bind"
            arguments[0]: Literal[273,277] raw="null"
            arguments[1]: ArrowFunctionExpression[279,292] expression
              body: Literal[285,292] value="bound" raw="\"bound\""
      body[1]: ReturnStatement[296,322]
        argument: CallExpression[303,321]
          callee: LogicalExpression[304,318] operator="&&"
            left: Identifier[304,309] name="value"
            right: Identifier[313,318] name="value"
  body[4]: ExpressionStatement[325,376]
    expression: CallExpression[325,375]
      callee: MemberExpression[325,336]
        object: Identifier[325,332] name="console"
        property: Identifier[333,336] name="log"
      arguments[0]: CallExpression[337,348]
        callee: Identifier[337,342] name="first"
        arguments: Literal[343,347] raw="null"
      arguments[1]: CallExpression[350,356]
        callee: Identifier[350,354] name="once"
      arguments[2]: CallExpression[358,364]
        callee: Identifier[358,362] name="once"
      arguments[3]: CallExpression[366,374]
        callee: Identifier[366,372] name="method"
```

## prints {"mode":"beautify"}: code

```
const call = (fn) => fn(1);
function first(item) {
  var value = call(() => item ? null : String(item));
  return String(value || value);
}
function once() {
  var value = call(() => console.log("once"));
  return value || value;
}
function method() {
  var value = call.bind(null, () => "bound");
  return (value && value)();
}
console.log(first(null), once(), once(), method());
```

## prints {"mode":"minify"}: code

```
const call=fn=>fn(1);function first(item){var value=call(()=>item?null:String(item));return String(value||value)}function once(){var value=call(()=>console.log("once"));return value||value}function method(){var value=call.bind(null,()=>"bound");return(value&&value)()}console.log(first(null),once(),once(),method());
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
let l=l=>l(1);function n(){return l(()=>console.log("once"))}console.log(String(l(()=>"null")),n(),n(),l.bind(null,()=>"bound")());
```

## prints {"mode":"copy"}: code

```
const call = (fn) => fn(1);
function first(item) {
	var value = call(() => (item ? null : String(item)));
	return String(value || value);
}
function once() {
	var value = call(() => console.log("once"));
	return value || value;
}
function method() {
	var value = call.bind(null, () => "bound");
	return (value && value)();
}
console.log(first(null), once(), once(), method());

```
