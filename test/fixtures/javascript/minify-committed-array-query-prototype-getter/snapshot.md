## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,27] .[27,28] name[28,37] ,[37,38] string[39,42|40,41]="1" ,[42,43] {[44,45] name[47,50] :[50,51] function[52,60] ([61,62] )[62,63] {[64,65] name[68,75] .[75,76] name[76,79] ([79,80] string[80,85|81,84]="get" )[85,86] ;[86,87] return[90,96] num[97,98] ;[98,99] }[101,102] ,[102,103] name[105,117] :[117,118] true[119,123] }[124,125] )[125,126] ;[126,127] var[128,131] name[132,136] =[137,138] [[139,140] num[140,141] ,[141,142] ,[143,144] num[145,146] ][146,147] ;[147,148] name[149,156] .[156,157] name[157,160] ([160,161] [[161,162] ...[162,165] name[165,169] ,[169,170] num[171,172] ][172,173] [[173,174] num[174,175] ][175,176] )[176,177] ;[177,178] delete[179,185] name[186,191] .[191,192] name[192,201] [[201,202] num[202,203] ][203,204] ;[204,205] end=206
```

## parses: tree

```
Program[0,206] sourceType="module"
  body[0]: ExpressionStatement[0,127]
    expression: CallExpression[0,126]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: MemberExpression[22,37]
        object: Identifier[22,27] name="Array"
        property: Identifier[28,37] name="prototype"
      arguments[1]: Literal[39,42] value="1" raw="\"1\""
      arguments[2]: ObjectExpression[44,125]
        properties[0]: Property[47,102] kind="init"
          key: Identifier[47,50] name="get"
          value: FunctionExpression[52,102]
            body: BlockStatement[64,102]
              body[0]: ExpressionStatement[68,87]
                expression: CallExpression[68,86]
                  callee: MemberExpression[68,79]
                    object: Identifier[68,75] name="console"
                    property: Identifier[76,79] name="log"
                  arguments: Literal[80,85] value="get" raw="\"get\""
              body[1]: ReturnStatement[90,99]
                argument: Literal[97,98] value=9 raw="9"
        properties[1]: Property[105,123] kind="init"
          key: Identifier[105,117] name="configurable"
          value: Literal[119,123] value=true raw="true"
  body[1]: VariableDeclaration[128,148] kind="var"
    declarations: VariableDeclarator[132,147]
      id: Identifier[132,136] name="list"
      init: ArrayExpression[139,147]
        elements[0]: Literal[140,141] value=4 raw="4"
        elements[1]: null
        elements[2]: Literal[145,146] value=5 raw="5"
  body[2]: ExpressionStatement[149,178]
    expression: CallExpression[149,177]
      callee: MemberExpression[149,160]
        object: Identifier[149,156] name="console"
        property: Identifier[157,160] name="log"
      arguments: MemberExpression[161,176] computed
        object: ArrayExpression[161,173]
          elements[0]: SpreadElement[162,169]
            argument: Identifier[165,169] name="list"
          elements[1]: Literal[171,172] value=2 raw="2"
        property: Literal[174,175] value=1 raw="1"
  body[3]: ExpressionStatement[179,205]
    expression: UnaryExpression[179,204] prefix operator="delete"
      argument: MemberExpression[186,204] computed
        object: MemberExpression[186,201]
          object: Identifier[186,191] name="Array"
          property: Identifier[192,201] name="prototype"
        property: Literal[202,203] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
  Array.prototype,
  "1",
  {
    get: function () {
      console.log("get");
      return 9;
    },
    configurable: true,
  }
);
var list = [4, , 5];
console.log([...list, 2][1]);
delete Array.prototype[1];
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(Array.prototype,"1",{get:function(){console.log("get");return 9},configurable:true});var list=[4,,5];console.log([...list,2][1]);delete Array.prototype[1];
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
Object.defineProperty(Array.prototype,"1",{get:function(){return console.log("get"),9},configurable:!0}),console.log([...[4,,5],2][1]),delete Array.prototype[1];
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
Object.defineProperty(Array.prototype,"1",{get:function(){return console.log("get"),9},configurable:!0}),console.log([...[4,,5],2][1]),delete Array.prototype[1];
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(Array.prototype, "1", {
	get: function () {
		console.log("get");
		return 9;
	},
	configurable: true
});
var list = [4, , 5];
console.log([...list, 2][1]);
delete Array.prototype[1];

```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":false,"mangle":true}: code

```
Object.defineProperty(Array.prototype,"1",{get:function(){return console.log("get"),9},configurable:!0}),console.log([...[4,,5],2][1]),delete Array.prototype[1];
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":true,"mangle":false}: code

```
Object.defineProperty(Array.prototype,"1",{get:function(){return console.log("get"),9},configurable:!0}),console.log([...[4,,5],2][1]),delete Array.prototype[1];
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":true,"mangle":true}: code

```
Object.defineProperty(Array.prototype,"1",{get:function(){return console.log("get"),9},configurable:!0}),console.log([...[4,,5],2][1]),delete Array.prototype[1];
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":false,"mangle":false}: code

```
Object.defineProperty(Array.prototype,"1",{get:function(){return console.log("get"),9},configurable:!0}),console.log([...[4,,5],2][1]),delete Array.prototype[1];
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":false,"mangle":true}: code

```
Object.defineProperty(Array.prototype,"1",{get:function(){return console.log("get"),9},configurable:!0}),console.log([...[4,,5],2][1]),delete Array.prototype[1];
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":true,"mangle":false}: code

```
Object.defineProperty(Array.prototype,"1",{get:function(){return console.log("get"),9},configurable:!0}),console.log([...[4,,5],2][1]),delete Array.prototype[1];
```
