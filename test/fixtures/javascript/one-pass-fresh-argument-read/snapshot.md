## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([14,15] function[15,23] ([24,25] name[25,29] )[29,30] {[31,32] name[35,39] .[39,40] name[40,46] ;[46,47] return[50,56] num[57,58] ;[58,59] }[61,62] )[62,63] ([63,64] [[64,65] num[65,66] ,[66,67] num[68,69] ][69,70] )[70,71] )[72,73] ;[73,74] name[75,82] .[82,83] name[83,86] ([86,87] ([89,90] function[90,98] ([99,100] name[100,106] )[106,107] {[108,109] name[112,118] .[118,119] name[119,120] ;[120,121] return[124,130] num[131,132] ;[132,133] }[135,136] )[136,137] ([137,138] {[138,139] name[140,141] :[141,142] num[143,144] }[145,146] )[146,147] )[148,149] ;[149,150] name[151,158] .[158,159] name[159,162] ([162,163] ([165,166] function[166,174] ([175,176] name[176,180] )[180,181] {[182,183] name[186,195] [[195,196] num[196,197] ][197,198] =[199,200] [[201,202] num[202,203] ][203,204] ;[204,205] name[208,212] .[212,213] name[213,219] ;[219,220] return[223,229] name[230,234] ;[234,235] }[237,238] )[238,239] ([239,240] [[240,241] num[241,242] ,[242,243] num[244,245] ][245,246] )[246,247] )[248,249] ;[249,250] end=251
```

## parses: tree

```
Program[0,251] sourceType="module"
  body[0]: ExpressionStatement[0,74]
    expression: CallExpression[0,73]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[14,71]
        callee: FunctionExpression[15,62]
          params: Identifier[25,29] name="list"
          body: BlockStatement[31,62]
            body[0]: ExpressionStatement[35,47]
              expression: MemberExpression[35,46]
                object: Identifier[35,39] name="list"
                property: Identifier[40,46] name="length"
            body[1]: ReturnStatement[50,59]
              argument: Literal[57,58] value=1 raw="1"
        arguments: ArrayExpression[64,70]
          elements[0]: Literal[65,66] value=1 raw="1"
          elements[1]: Literal[68,69] value=2 raw="2"
  body[1]: ExpressionStatement[75,150]
    expression: CallExpression[75,149]
      callee: MemberExpression[75,86]
        object: Identifier[75,82] name="console"
        property: Identifier[83,86] name="log"
      arguments: CallExpression[89,147]
        callee: FunctionExpression[90,136]
          params: Identifier[100,106] name="object"
          body: BlockStatement[108,136]
            body[0]: ExpressionStatement[112,121]
              expression: MemberExpression[112,120]
                object: Identifier[112,118] name="object"
                property: Identifier[119,120] name="x"
            body[1]: ReturnStatement[124,133]
              argument: Literal[131,132] value=2 raw="2"
        arguments: ObjectExpression[138,146]
          properties: Property[140,144] kind="init"
            key: Identifier[140,141] name="x"
            value: Literal[143,144] value=1 raw="1"
  body[2]: ExpressionStatement[151,250]
    expression: CallExpression[151,249]
      callee: MemberExpression[151,162]
        object: Identifier[151,158] name="console"
        property: Identifier[159,162] name="log"
      arguments: CallExpression[165,247]
        callee: FunctionExpression[166,238]
          params: Identifier[176,180] name="list"
          body: BlockStatement[182,238]
            body[0]: ExpressionStatement[186,205]
              expression: AssignmentExpression[186,204] operator="="
                left: MemberExpression[186,198] computed
                  object: Identifier[186,195] name="arguments"
                  property: Literal[196,197] value=0 raw="0"
                right: ArrayExpression[201,204]
                  elements: Literal[202,203] value=3 raw="3"
            body[1]: ExpressionStatement[208,220]
              expression: MemberExpression[208,219]
                object: Identifier[208,212] name="list"
                property: Identifier[213,219] name="length"
            body[2]: ReturnStatement[223,235]
              argument: Identifier[230,234] name="list"
        arguments: ArrayExpression[240,246]
          elements[0]: Literal[241,242] value=1 raw="1"
          elements[1]: Literal[244,245] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function (list) {
    list.length;
    return 1;
  }([1, 2])
);
console.log(
  function (object) {
    object.x;
    return 2;
  }({ x: 1 })
);
console.log(
  function (list) {
    arguments[0] = [3];
    list.length;
    return list;
  }([1, 2])
);
```

## prints {"mode":"minify"}: code

```
console.log(function(list){list.length;return 1}([1,2]));console.log(function(object){object.x;return 2}({x:1}));console.log(function(list){arguments[0]=[3];list.length;return list}([1,2]));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(1),console.log(2),console.log(function(list){return arguments[0]=[3],list.length,list}([1,2]));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(1),console.log(2),console.log(function(list){return arguments[0]=[3],list.length,list}([1,2]));
```

## prints {"mode":"copy"}: code

```
console.log(
	(function (list) {
		list.length;
		return 1;
	})([1, 2])
);
console.log(
	(function (object) {
		object.x;
		return 2;
	})({ x: 1 })
);
console.log(
	(function (list) {
		arguments[0] = [3];
		list.length;
		return list;
	})([1, 2])
);

```
