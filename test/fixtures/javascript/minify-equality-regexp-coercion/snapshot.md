## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] name[15,21] .[21,22] name[22,31] .[31,32] name[32,40] =[41,42] function[43,51] ([52,53] )[53,54] {[55,56] return[58,64] name[65,71] ([71,72] name[72,77] )[77,78] ;[78,79] }[80,81] ;[81,82] function[83,91] name[92,96] ([96,97] )[97,98] {[99,100] name[102,107] =[108,109] num[110,111] ;[111,112] return[114,120] num[121,122] ;[122,123] }[124,125] name[126,133] .[133,134] name[134,137] ([137,138] +/-[138,139] regexp[139,142|140,141]=/x/ ==/!=/===/!==[143,146] name[147,151] ([151,152] )[152,153] )[153,154] ;[154,155] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="state"
      init: Literal[12,13] value=0 raw="0"
  body[1]: ExpressionStatement[15,82]
    expression: AssignmentExpression[15,81] operator="="
      left: MemberExpression[15,40]
        object: MemberExpression[15,31]
          object: Identifier[15,21] name="RegExp"
          property: Identifier[22,31] name="prototype"
        property: Identifier[32,40] name="toString"
      right: FunctionExpression[43,81]
        body: BlockStatement[55,81]
          body: ReturnStatement[58,79]
            argument: CallExpression[65,78]
              callee: Identifier[65,71] name="String"
              arguments: Identifier[72,77] name="state"
  body[2]: FunctionDeclaration[83,125]
    id: Identifier[92,96] name="next"
    body: BlockStatement[99,125]
      body[0]: ExpressionStatement[102,112]
        expression: AssignmentExpression[102,111] operator="="
          left: Identifier[102,107] name="state"
          right: Literal[110,111] value=1 raw="1"
      body[1]: ReturnStatement[114,123]
        argument: Literal[121,122] value=0 raw="0"
  body[3]: ExpressionStatement[126,155]
    expression: CallExpression[126,154]
      callee: MemberExpression[126,137]
        object: Identifier[126,133] name="console"
        property: Identifier[134,137] name="log"
      arguments: BinaryExpression[138,153] operator="==="
        left: UnaryExpression[138,142] prefix operator="-"
          argument: Literal[139,142] raw="/x/"
        right: CallExpression[147,153]
          callee: Identifier[147,151] name="next"
```

## prints {"mode":"beautify"}: code

```
var state = 0;
RegExp.prototype.toString =
  function() {
    return String(state);
  };
function next() {
  state = 1;
  return 0;
}
console.log(-/x/ === next());
```

## prints {"mode":"minify"}: code

```
var state=0;RegExp.prototype.toString=function(){return String(state)};function next(){state=1;return 0}console.log(-/x/===next());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var state=0;RegExp.prototype.toString=function(){return String(state)};function next(){return state=1,0}console.log(-/x/===next());
```

## prints {"mode":"copy"}: code

```
var state = 0;
RegExp.prototype.toString = function () {
	return String(state);
};
function next() {
	state = 1;
	return 0;
}
console.log(-/x/ === next());

```
