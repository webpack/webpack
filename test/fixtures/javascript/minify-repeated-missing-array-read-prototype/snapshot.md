## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] var[15,18] name[19,25] =[26,27] string[28,30|29,29]="" ;[30,31] function[32,40] name[41,45] ([45,46] name[46,51] )[51,52] {[53,54] name[55,61] _=[62,64] name[65,70] +/-[71,72] string[73,76|74,75]="," ;[76,77] }[78,79] name[80,86] .[86,87] name[87,101] ([101,102] name[102,107] .[107,108] name[108,117] ,[117,118] string[119,122|120,121]="0" ,[122,123] {[124,125] name[127,139] :[139,140] true[141,145] ,[145,146] name[148,151] :[151,152] function[153,161] ([162,163] )[163,164] {[165,166] name[167,172] _=[173,175] num[176,177] ;[177,178] return[179,185] num[186,187] ;[187,188] }[189,190] }[191,192] )[192,193] ;[193,194] try[195,198] {[199,200] name[202,206] ([206,207] [[207,208] ][208,209] [[209,210] num[210,211] ][211,212] )[212,213] ;[213,214] name[216,220] ([220,221] [[221,222] ][222,223] [[223,224] num[224,225] ][225,226] )[226,227] ;[227,228] }[229,230] finally[231,238] {[239,240] delete[242,248] name[249,254] .[254,255] name[255,264] [[264,265] num[265,266] ][266,267] ;[267,268] }[269,270] name[271,278] .[278,279] name[279,282] ([282,283] name[283,288] ,[288,289] name[290,296] )[296,297] ;[297,298] end=299
```

## parses: tree

```
Program[0,299] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: VariableDeclaration[15,31] kind="var"
    declarations: VariableDeclarator[19,30]
      id: Identifier[19,25] name="result"
      init: Literal[28,30] raw="\"\""
  body[2]: FunctionDeclaration[32,79]
    id: Identifier[41,45] name="take"
    params: Identifier[46,51] name="value"
    body: BlockStatement[53,79]
      body: ExpressionStatement[55,77]
        expression: AssignmentExpression[55,76] operator="+="
          left: Identifier[55,61] name="result"
          right: BinaryExpression[65,76] operator="+"
            left: Identifier[65,70] name="value"
            right: Literal[73,76] value="," raw="\",\""
  body[3]: ExpressionStatement[80,194]
    expression: CallExpression[80,193]
      callee: MemberExpression[80,101]
        object: Identifier[80,86] name="Object"
        property: Identifier[87,101] name="defineProperty"
      arguments[0]: MemberExpression[102,117]
        object: Identifier[102,107] name="Array"
        property: Identifier[108,117] name="prototype"
      arguments[1]: Literal[119,122] value="0" raw="\"0\""
      arguments[2]: ObjectExpression[124,192]
        properties[0]: Property[127,145] kind="init"
          key: Identifier[127,139] name="configurable"
          value: Literal[141,145] value=true raw="true"
        properties[1]: Property[148,190] kind="init"
          key: Identifier[148,151] name="get"
          value: FunctionExpression[153,190]
            body: BlockStatement[165,190]
              body[0]: ExpressionStatement[167,178]
                expression: AssignmentExpression[167,177] operator="+="
                  left: Identifier[167,172] name="calls"
                  right: Literal[176,177] value=1 raw="1"
              body[1]: ReturnStatement[179,188]
                argument: Literal[186,187] value=7 raw="7"
  body[4]: TryStatement[195,270]
    block: BlockStatement[199,230]
      body[0]: ExpressionStatement[202,214]
        expression: CallExpression[202,213]
          callee: Identifier[202,206] name="take"
          arguments: MemberExpression[207,212] computed
            object: ArrayExpression[207,209]
            property: Literal[210,211] value=0 raw="0"
      body[1]: ExpressionStatement[216,228]
        expression: CallExpression[216,227]
          callee: Identifier[216,220] name="take"
          arguments: MemberExpression[221,226] computed
            object: ArrayExpression[221,223]
            property: Literal[224,225] value=0 raw="0"
    finalizer: BlockStatement[239,270]
      body: ExpressionStatement[242,268]
        expression: UnaryExpression[242,267] prefix operator="delete"
          argument: MemberExpression[249,267] computed
            object: MemberExpression[249,264]
              object: Identifier[249,254] name="Array"
              property: Identifier[255,264] name="prototype"
            property: Literal[265,266] value=0 raw="0"
  body[5]: ExpressionStatement[271,298]
    expression: CallExpression[271,297]
      callee: MemberExpression[271,282]
        object: Identifier[271,278] name="console"
        property: Identifier[279,282] name="log"
      arguments[0]: Identifier[283,288] name="calls"
      arguments[1]: Identifier[290,296] name="result"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
var result = "";
function take(value) {
  result += value + ",";
}
Object.defineProperty(
  Array.prototype,
  "0",
  {
    configurable: true,
    get: function () {
      calls += 1;
      return 7;
    },
  }
);
try {
  take([][0]);
  take([][0]);
} finally {
  delete Array.prototype[0];
}
console.log(calls, result);
```

## prints {"mode":"minify"}: code

```
var calls=0;var result="";function take(value){result+=value+","}Object.defineProperty(Array.prototype,"0",{configurable:true,get:function(){calls+=1;return 7}});try{take([][0]);take([][0])}finally{delete Array.prototype[0]}console.log(calls,result);
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false,"ecma":2020}: code

```
var calls=0,result=``;function take(value){result+=value+`,`}Object.defineProperty(Array.prototype,"0",{configurable:!0,get:function(){return calls+=1,7}});try{take([][0]),take([][0])}finally{delete Array.prototype[0]}console.log(calls,result);
```

## prints {"mode":"copy"}: code

```
var calls = 0;
var result = "";
function take(value) { result += value + ","; }
Object.defineProperty(Array.prototype, "0", {
 configurable: true,
 get: function () { calls += 1; return 7; }
});
try {
 take([][0]);
 take([][0]);
} finally {
 delete Array.prototype[0];
}
console.log(calls, result);

```
