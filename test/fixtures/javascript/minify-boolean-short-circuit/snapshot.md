## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] return[26,32] [[33,34] name[34,39] ?[40,41] true[42,46] :[47,48] num[49,50] ,[50,51] name[52,57] ?[58,59] string[60,62|61,61]="" :[63,64] false[65,70] ,[70,71] name[72,77] ?[78,79] num[80,81] :[82,83] false[84,89] ,[89,90] name[91,96] ?[97,98] true[99,103] :[104,105] void[106,110] num[111,112] ][112,113] ;[113,114] }[115,116] name[117,124] .[124,125] name[125,128] ([128,129] [[129,130] num[130,131] ,[131,132] string[133,135|134,134]="" ,[135,136] null[137,141] ,[141,142] name[143,152] ,[152,153] num[154,155] ,[155,156] {[157,158] }[158,159] ][159,160] .[160,161] name[161,164] ([164,165] name[165,171] )[171,172] )[172,173] ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: FunctionDeclaration[0,116]
    id: Identifier[9,15] name="choose"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,116]
      body: ReturnStatement[26,114]
        argument: ArrayExpression[33,113]
          elements[0]: ConditionalExpression[34,50]
            test: Identifier[34,39] name="value"
            consequent: Literal[42,46] value=true raw="true"
            alternate: Literal[49,50] value=0 raw="0"
          elements[1]: ConditionalExpression[52,70]
            test: Identifier[52,57] name="value"
            consequent: Literal[60,62] raw="\"\""
            alternate: Literal[65,70] value=false raw="false"
          elements[2]: ConditionalExpression[72,89]
            test: Identifier[72,77] name="value"
            consequent: Literal[80,81] value=1 raw="1"
            alternate: Literal[84,89] value=false raw="false"
          elements[3]: ConditionalExpression[91,112]
            test: Identifier[91,96] name="value"
            consequent: Literal[99,103] value=true raw="true"
            alternate: UnaryExpression[106,112] prefix operator="void"
              argument: Literal[111,112] value=0 raw="0"
  body[1]: ExpressionStatement[117,174]
    expression: CallExpression[117,173]
      callee: MemberExpression[117,128]
        object: Identifier[117,124] name="console"
        property: Identifier[125,128] name="log"
      arguments: CallExpression[129,172]
        callee: MemberExpression[129,164]
          object: ArrayExpression[129,160]
            elements[0]: Literal[130,131] value=0 raw="0"
            elements[1]: Literal[133,135] raw="\"\""
            elements[2]: Literal[137,141] raw="null"
            elements[3]: Identifier[143,152] name="undefined"
            elements[4]: Literal[154,155] value=2 raw="2"
            elements[5]: ObjectExpression[157,159]
          property: Identifier[161,164] name="map"
        arguments: Identifier[165,171] name="choose"
```

## prints {"mode":"beautify"}: code

```
function choose(value) {
  return [
    value ? true : 0,
    value ? "" : false,
    value ? 1 : false,
    value ? true : void 0
  ];
}
console.log([0, "", null, undefined, 2, {}].map(choose));
```

## prints {"mode":"minify"}: code

```
function choose(value){return[value?true:0,value?"":false,value?1:false,value?true:void 0]}console.log([0,"",null,undefined,2,{}].map(choose));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function choose(value){return[!!value||0,!!value&&"",!!value&&1,value?!0:void 0]}console.log([0,"",null,void 0,2,{}].map(choose));
```

## prints {"mode":"copy"}: code

```
function choose(value) {
	return [value ? true : 0, value ? "" : false, value ? 1 : false, value ? true : void 0];
}
console.log([0, "", null, undefined, 2, {}].map(choose));

```
