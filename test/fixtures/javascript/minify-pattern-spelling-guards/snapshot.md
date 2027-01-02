## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] {[14,15] name[16,17] :[17,18] name[19,24] ,[24,25] name[26,27] :[27,28] name[29,35] ,[35,36] name[37,38] :[38,39] name[40,45] =[46,47] num[48,49] ,[49,50] [[51,52] string[52,55|53,54]="c" ][55,56] :[56,57] name[58,64] =[65,66] num[67,68] ,[68,69] name[70,79] :[79,80] name[81,90] }[91,92] )[92,93] {[94,95] const[97,102] name[103,104] =[105,106] num[107,108] ;[108,109] return[111,117] [[118,119] name[119,124] ,[124,125] name[126,132] ,[132,133] name[134,139] ,[139,140] name[141,147] ,[147,148] name[149,158] ==/!=/===/!==[159,162] null[163,167] ,[167,168] name[169,170] ][170,171] .[171,172] name[172,176] ([176,177] string[177,180|178,179]="," )[180,181] ;[181,182] }[183,184] function[185,193] name[194,199] ([199,200] {[200,201] name[202,203] :[203,204] name[205,213] =[214,215] function[216,224] ([225,226] )[226,227] {[228,229] }[229,230] }[231,232] =[233,234] {[235,236] }[236,237] )[237,238] {[239,240] return[242,248] name[249,257] .[257,258] name[258,262] ;[262,263] }[264,265] name[266,269] name[270,278] ;[278,279] ([280,281] {[281,282] name[283,284] :[284,285] name[286,294] }[295,296] =[297,298] {[299,300] name[301,302] :[302,303] num[304,305] }[306,307] )[307,308] ;[308,309] name[310,317] .[317,318] name[318,321] ([321,322] name[322,326] ([326,327] {[327,328] name[329,330] :[330,331] num[332,333] ,[333,334] name[335,344] :[344,345] null[346,350] }[351,352] )[352,353] ,[353,354] name[355,360] ([360,361] )[361,362] ,[362,363] name[364,372] )[372,373] ;[373,374] end=375
```

## parses: tree

```
Program[0,375] sourceType="module"
  body[0]: FunctionDeclaration[0,184]
    id: Identifier[9,13] name="read"
    params: ObjectPattern[14,92]
      properties[0]: Property[16,24] kind="init"
        key: Identifier[16,17] name="a"
        value: Identifier[19,24] name="first"
      properties[1]: Property[26,35] kind="init"
        key: Identifier[26,27] name="a"
        value: Identifier[29,35] name="second"
      properties[2]: Property[37,49] kind="init"
        key: Identifier[37,38] name="b"
        value: AssignmentPattern[40,49]
          left: Identifier[40,45] name="third"
          right: Literal[48,49] value=7 raw="7"
      properties[3]: Property[51,68] computed kind="init"
        key: Literal[52,55] value="c" raw="\"c\""
        value: AssignmentPattern[58,68]
          left: Identifier[58,64] name="fourth"
          right: Literal[67,68] value=8 raw="8"
      properties[4]: Property[70,90] kind="init"
        key: Identifier[70,79] name="__proto__"
        value: Identifier[81,90] name="prototype"
    body: BlockStatement[94,184]
      body[0]: VariableDeclaration[97,109] kind="const"
        declarations: VariableDeclarator[103,108]
          id: Identifier[103,104] name="a"
          init: Literal[107,108] value=9 raw="9"
      body[1]: ReturnStatement[111,182]
        argument: CallExpression[118,181]
          callee: MemberExpression[118,176]
            object: ArrayExpression[118,171]
              elements[0]: Identifier[119,124] name="first"
              elements[1]: Identifier[126,132] name="second"
              elements[2]: Identifier[134,139] name="third"
              elements[3]: Identifier[141,147] name="fourth"
              elements[4]: BinaryExpression[149,167] operator="==="
                left: Identifier[149,158] name="prototype"
                right: Literal[163,167] raw="null"
              elements[5]: Identifier[169,170] name="a"
            property: Identifier[172,176] name="join"
          arguments: Literal[177,180] value="," raw="\",\""
  body[1]: FunctionDeclaration[185,265]
    id: Identifier[194,199] name="named"
    params: AssignmentPattern[200,237]
      left: ObjectPattern[200,232]
        properties: Property[202,230] kind="init"
          key: Identifier[202,203] name="f"
          value: AssignmentPattern[205,230]
            left: Identifier[205,213] name="original"
            right: FunctionExpression[216,230]
              body: BlockStatement[228,230]
      right: ObjectExpression[235,237]
    body: BlockStatement[239,265]
      body: ReturnStatement[242,263]
        argument: MemberExpression[249,262]
          object: Identifier[249,257] name="original"
          property: Identifier[258,262] name="name"
  body[2]: VariableDeclaration[266,279] kind="let"
    declarations: VariableDeclarator[270,278]
      id: Identifier[270,278] name="assigned"
  body[3]: ExpressionStatement[280,309]
    expression: AssignmentExpression[281,307] operator="="
      left: ObjectPattern[281,296]
        properties: Property[283,294] kind="init"
          key: Identifier[283,284] name="x"
          value: Identifier[286,294] name="assigned"
      right: ObjectExpression[299,307]
        properties: Property[301,305] kind="init"
          key: Identifier[301,302] name="x"
          value: Literal[304,305] value=5 raw="5"
  body[4]: ExpressionStatement[310,374]
    expression: CallExpression[310,373]
      callee: MemberExpression[310,321]
        object: Identifier[310,317] name="console"
        property: Identifier[318,321] name="log"
      arguments[0]: CallExpression[322,353]
        callee: Identifier[322,326] name="read"
        arguments: ObjectExpression[327,352]
          properties[0]: Property[329,333] kind="init"
            key: Identifier[329,330] name="a"
            value: Literal[332,333] value=1 raw="1"
          properties[1]: Property[335,350] kind="init"
            key: Identifier[335,344] name="__proto__"
            value: Literal[346,350] raw="null"
      arguments[1]: CallExpression[355,362]
        callee: Identifier[355,360] name="named"
      arguments[2]: Identifier[364,372] name="assigned"
```

## prints {"mode":"beautify"}: code

```
function read(
  { a: first, a: second, b: third = 7, ["c"]: fourth = 8, __proto__: prototype }
) {
  const a = 9;
  return [first, second, third, fourth, prototype === null, a].join(",");
}
function named({ f: original = function () {} } = {}) {
  return original.name;
}
let assigned;
({ x: assigned } = { x: 5 });
console.log(read({ a: 1, __proto__: null }), named(), assigned);
```

## prints {"mode":"minify"}: code

```
function read({a:first,a:second,b:third=7,["c"]:fourth=8,__proto__:prototype}){const a=9;return[first,second,third,fourth,prototype===null,a].join(",")}function named({f:original=function(){}}={}){return original.name}let assigned;({x:assigned}={x:5});console.log(read({a:1,__proto__:null}),named(),assigned);
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":{"toplevel":true},"keep_fnames":true}: code

```
function read({a:n,a:o,b:t=7,c:r=8,__proto__:e}){return[n,o,t,r,e===null,9].join(",")}function named({f:original=function(){}}={}){return original.name}let n;({x:n}={x:5});console.log(read({a:1,__proto__:null}),named(),n);
```

## prints {"mode":"copy"}: code

```
function read({ a: first, a: second, b: third = 7, ["c"]: fourth = 8, __proto__: prototype }) {
	const a = 9;
	return [first, second, third, fourth, prototype === null, a].join(",");
}
function named({ f: original = function () {} } = {}) {
	return original.name;
}
let assigned;
({ x: assigned } = { x: 5 });
console.log(read({ a: 1, __proto__: null }), named(), assigned);

```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"keep_fnames":true}: code

```
function read({a:first,a:second,b:third=7,c:fourth=8,__proto__:prototype}){return[first,second,third,fourth,prototype===null,9].join(",")}function named({f:original=function(){}}={}){return original.name}let assigned;({x:assigned}={x:5});console.log(read({a:1,__proto__:null}),named(),assigned);
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":{"toplevel":true,"reserved":["a","b","f"]},"keep_fnames":true}: code

```
function read({a:n,a:o,b:t=7,c:r=8,__proto__:e}){return[n,o,t,r,e===null,9].join(",")}function named({f:original=function(){}}={}){return original.name}let n;({x:n}={x:5});console.log(read({a:1,__proto__:null}),named(),n);
```
