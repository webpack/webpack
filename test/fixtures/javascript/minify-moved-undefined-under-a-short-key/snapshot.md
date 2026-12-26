## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] ,[18,19] name[20,22] ,[22,23] name[24,29] ,[29,30] name[31,34] ,[34,35] name[36,39] )[39,40] {[41,42] return[44,50] {[51,52] name[53,57] ,[57,58] name[59,61] ,[61,62] name[63,68] ,[68,69] name[70,73] ,[73,74] name[75,78] }[79,80] ;[80,81] }[82,83] name[84,90] .[90,91] name[91,98] =[99,100] ([101,102] name[102,104] ,[104,105] name[106,112] )[112,113] =>[114,116] name[117,121] ([121,122] num[122,123] ,[123,124] name[125,127] ,[127,128] name[129,138] ,[138,139] name[140,149] ,[149,150] name[151,157] )[157,158] ;[158,159] name[160,167] .[167,168] name[168,171] ([171,172] name[172,178] .[178,179] name[179,183] ([183,184] name[184,190] .[190,191] name[191,198] ([198,199] num[199,200] ,[200,201] num[202,203] )[203,204] )[204,205] .[205,206] name[206,210] ([210,211] )[211,212] ,[212,213] name[214,220] .[220,221] name[221,228] ([228,229] num[229,230] ,[230,231] num[232,233] )[233,234] .[234,235] name[235,238] )[238,239] ;[239,240] name[241,248] .[248,249] name[249,252] ([252,253] string[253,264|254,263]="undefined" in[265,267] {[268,269] name[270,279] :[279,280] name[281,290] }[291,292] ,[292,293] string[294,305|295,304]="undefined" in[306,308] {[309,310] name[311,320] }[321,322] )[322,323] ;[323,324] end=325
```

## parses: tree

```
Program[0,325] sourceType="module"
  body[0]: FunctionDeclaration[0,83]
    id: Identifier[9,13] name="node"
    params[0]: Identifier[14,18] name="type"
    params[1]: Identifier[20,22] name="id"
    params[2]: Identifier[24,29] name="state"
    params[3]: Identifier[31,34] name="key"
    params[4]: Identifier[36,39] name="map"
    body: BlockStatement[41,83]
      body: ReturnStatement[44,81]
        argument: ObjectExpression[51,80]
          properties[0]: Property[53,57] shorthand kind="init"
            key: Identifier[53,57] name="type"
            value: Identifier[53,57] name="type"
          properties[1]: Property[59,61] shorthand kind="init"
            key: Identifier[59,61] name="id"
            value: Identifier[59,61] name="id"
          properties[2]: Property[63,68] shorthand kind="init"
            key: Identifier[63,68] name="state"
            value: Identifier[63,68] name="state"
          properties[3]: Property[70,73] shorthand kind="init"
            key: Identifier[70,73] name="key"
            value: Identifier[70,73] name="key"
          properties[4]: Property[75,78] shorthand kind="init"
            key: Identifier[75,78] name="map"
            value: Identifier[75,78] name="map"
  body[1]: ExpressionStatement[84,159]
    expression: AssignmentExpression[84,158] operator="="
      left: MemberExpression[84,98]
        object: Identifier[84,90] name="module"
        property: Identifier[91,98] name="exports"
      right: ArrowFunctionExpression[101,158] expression
        params[0]: Identifier[102,104] name="id"
        params[1]: Identifier[106,112] name="values"
        body: CallExpression[117,158]
          callee: Identifier[117,121] name="node"
          arguments[0]: Literal[122,123] value=9 raw="9"
          arguments[1]: Identifier[125,127] name="id"
          arguments[2]: Identifier[129,138] name="undefined"
          arguments[3]: Identifier[140,149] name="undefined"
          arguments[4]: Identifier[151,157] name="values"
  body[2]: ExpressionStatement[160,240]
    expression: CallExpression[160,239]
      callee: MemberExpression[160,171]
        object: Identifier[160,167] name="console"
        property: Identifier[168,171] name="log"
      arguments[0]: CallExpression[172,212]
        callee: MemberExpression[172,210]
          object: CallExpression[172,205]
            callee: MemberExpression[172,183]
              object: Identifier[172,178] name="Object"
              property: Identifier[179,183] name="keys"
            arguments: CallExpression[184,204]
              callee: MemberExpression[184,198]
                object: Identifier[184,190] name="module"
                property: Identifier[191,198] name="exports"
              arguments[0]: Literal[199,200] value=1 raw="1"
              arguments[1]: Literal[202,203] value=2 raw="2"
          property: Identifier[206,210] name="join"
      arguments[1]: MemberExpression[214,238]
        object: CallExpression[214,234]
          callee: MemberExpression[214,228]
            object: Identifier[214,220] name="module"
            property: Identifier[221,228] name="exports"
          arguments[0]: Literal[229,230] value=1 raw="1"
          arguments[1]: Literal[232,233] value=2 raw="2"
        property: Identifier[235,238] name="key"
  body[3]: ExpressionStatement[241,324]
    expression: CallExpression[241,323]
      callee: MemberExpression[241,252]
        object: Identifier[241,248] name="console"
        property: Identifier[249,252] name="log"
      arguments[0]: BinaryExpression[253,292] operator="in"
        left: Literal[253,264] value="undefined" raw="\"undefined\""
        right: ObjectExpression[268,292]
          properties: Property[270,290] kind="init"
            key: Identifier[270,279] name="undefined"
            value: Identifier[281,290] name="undefined"
      arguments[1]: BinaryExpression[294,322] operator="in"
        left: Literal[294,305] value="undefined" raw="\"undefined\""
        right: ObjectExpression[309,322]
          properties: Property[311,320] shorthand kind="init"
            key: Identifier[311,320] name="undefined"
            value: Identifier[311,320] name="undefined"
```

## prints {"mode":"beautify"}: code

```
function node(type, id, state, key, map) {
  return { type: type, id: id, state: state, key: key, map: map };
}
module.exports = (id, values) => node(9, id, undefined, undefined, values);
console.log(Object.keys(module.exports(1, 2)).join(), module.exports(1, 2).key);
console.log(
  "undefined" in { undefined: undefined },
  "undefined" in { undefined: undefined }
);
```

## prints {"mode":"minify"}: code

```
function node(type,id,state,key,map){return{type:type,id:id,state:state,key:key,map:map}}module.exports=(id,values)=>node(9,id,undefined,undefined,values);console.log(Object.keys(module.exports(1,2)).join(),module.exports(1,2).key);console.log("undefined"in{undefined:undefined},"undefined"in{undefined:undefined});
```

## prints {"mode":"minify","ecma":2020,"compress":{"toplevel":true,"passes":1},"mangle":false}: code

```
module.exports=(id,values)=>function(id,state,key,map){return{type:9,id,state,key,map}}(id,void 0,void 0,values),console.log(Object.keys(module.exports(1,2)).join(),module.exports(1,2).key),console.log(`undefined`in{undefined},`undefined`in{undefined});
```

## prints {"mode":"copy"}: code

```
function node(type, id, state, key, map) {
	return { type, id, state, key, map };
}
module.exports = (id, values) => node(9, id, undefined, undefined, values);
console.log(Object.keys(module.exports(1, 2)).join(), module.exports(1, 2).key);
console.log("undefined" in { undefined: undefined }, "undefined" in { undefined });

```
