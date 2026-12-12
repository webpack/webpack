## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,16] =[17,18] {[19,20] name[22,25] null[26,30] ([30,31] )[31,32] {[33,34] return[37,43] name[44,45] ;[45,46] }[48,49] ,[49,50] name[52,55] name[56,65] ([65,66] name[66,67] )[67,68] {[69,70] name[73,74] =[75,76] name[77,78] ;[78,79] }[81,82] ,[82,83] name[85,93] :[93,94] num[95,96] }[97,98] ;[98,99] name[100,107] .[107,108] name[108,111] ([111,112] name[112,113] .[113,114] null[114,118] ,[118,119] ([120,121] name[121,122] .[122,123] name[123,132] =[133,134] num[135,136] )[136,137] ,[137,138] name[139,140] .[140,141] null[141,145] ,[145,146] name[147,148] .[148,149] name[149,157] )[157,158] ;[158,159] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: VariableDeclaration[11,99] kind="var"
    declarations: VariableDeclarator[15,98]
      id: Identifier[15,16] name="b"
      init: ObjectExpression[19,98]
        properties[0]: Property[22,49] kind="get"
          key: Identifier[26,30] name="null"
          value: FunctionExpression[30,49]
            body: BlockStatement[33,49]
              body: ReturnStatement[37,46]
                argument: Identifier[44,45] name="a"
        properties[1]: Property[52,82] kind="set"
          key: Identifier[56,65] name="undefined"
          value: FunctionExpression[65,82]
            params: Identifier[66,67] name="c"
            body: BlockStatement[69,82]
              body: ExpressionStatement[73,79]
                expression: AssignmentExpression[73,78] operator="="
                  left: Identifier[73,74] name="a"
                  right: Identifier[77,78] name="c"
        properties[2]: Property[85,96] kind="init"
          key: Identifier[85,93] name="Infinity"
          value: Literal[95,96] value=3 raw="3"
  body[2]: ExpressionStatement[100,159]
    expression: CallExpression[100,158]
      callee: MemberExpression[100,111]
        object: Identifier[100,107] name="console"
        property: Identifier[108,111] name="log"
      arguments[0]: MemberExpression[112,118]
        object: Identifier[112,113] name="b"
        property: Identifier[114,118] name="null"
      arguments[1]: AssignmentExpression[121,136] operator="="
        left: MemberExpression[121,132]
          object: Identifier[121,122] name="b"
          property: Identifier[123,132] name="undefined"
        right: Literal[135,136] value=2 raw="2"
      arguments[2]: MemberExpression[139,145]
        object: Identifier[139,140] name="b"
        property: Identifier[141,145] name="null"
      arguments[3]: MemberExpression[147,157]
        object: Identifier[147,148] name="b"
        property: Identifier[149,157] name="Infinity"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
var b =
  {
    get null() {
      return a;
    },
    set undefined(c) {
      a = c;
    },
    Infinity: 3
  };
console.log(b.null, b.undefined = 2, b.null, b.Infinity);
```

## prints {"mode":"minify"}: code

```
var a=1;var b={get null(){return a},set undefined(c){a=c},Infinity:3};console.log(b.null,b.undefined=2,b.null,b.Infinity);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var a=1,b={get null(){return a},set undefined(c){a=c},Infinity:3};console.log(b.null,b.undefined=2,b.null,b.Infinity);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=1,b={get null(){return a},set undefined(c){a=c},Infinity:3};console.log(b.null,b.undefined=2,b.null,b.Infinity);
```

## prints {"mode":"copy"}: code

```
var a = 1;
var b = {
	get null() {
		return a;
	},
	set undefined(c) {
		a = c;
	},
	Infinity: 3
};
console.log(b.null, (b.undefined = 2), b.null, b.Infinity);

```
