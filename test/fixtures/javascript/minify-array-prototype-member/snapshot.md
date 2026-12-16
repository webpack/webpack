## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,21] =[22,23] num[24,25] ;[25,26] name[27,34] .[34,35] name[35,38] ([38,39] [[39,40] num[40,41] ,[41,42] num[43,44] ,[44,45] num[46,47] ][47,48] .[48,49] name[49,54] )[54,55] ;[55,56] name[57,63] .[63,64] name[64,78] ([78,79] name[79,84] .[84,85] name[85,94] ,[94,95] string[96,101|97,100]="map" ,[101,102] {[103,104] name[106,109] :[109,110] function[111,119] ([120,121] )[121,122] {[123,124] return[127,133] this[134,138] ;[138,139] }[141,142] }[143,144] )[144,145] ;[145,146] name[147,154] .[154,155] name[155,158] ([158,159] [[159,160] num[160,161] ,[161,162] num[163,164] ][164,165] .[165,166] name[166,169] )[169,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: ExpressionStatement[0,26]
    expression: AssignmentExpression[0,25] operator="="
      left: MemberExpression[0,21]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,21] name="slice"
      right: Literal[24,25] value=1 raw="1"
  body[1]: ExpressionStatement[27,56]
    expression: CallExpression[27,55]
      callee: MemberExpression[27,38]
        object: Identifier[27,34] name="console"
        property: Identifier[35,38] name="log"
      arguments: MemberExpression[39,54]
        object: ArrayExpression[39,48]
          elements[0]: Literal[40,41] value=1 raw="1"
          elements[1]: Literal[43,44] value=2 raw="2"
          elements[2]: Literal[46,47] value=3 raw="3"
        property: Identifier[49,54] name="slice"
  body[2]: ExpressionStatement[57,146]
    expression: CallExpression[57,145]
      callee: MemberExpression[57,78]
        object: Identifier[57,63] name="Object"
        property: Identifier[64,78] name="defineProperty"
      arguments[0]: MemberExpression[79,94]
        object: Identifier[79,84] name="Array"
        property: Identifier[85,94] name="prototype"
      arguments[1]: Literal[96,101] value="map" raw="\"map\""
      arguments[2]: ObjectExpression[103,144]
        properties: Property[106,142] kind="init"
          key: Identifier[106,109] name="get"
          value: FunctionExpression[111,142]
            body: BlockStatement[123,142]
              body: ReturnStatement[127,139]
                argument: ThisExpression[134,138]
  body[3]: ExpressionStatement[147,171]
    expression: CallExpression[147,170]
      callee: MemberExpression[147,158]
        object: Identifier[147,154] name="console"
        property: Identifier[155,158] name="log"
      arguments: MemberExpression[159,169]
        object: ArrayExpression[159,165]
          elements[0]: Literal[160,161] value=4 raw="4"
          elements[1]: Literal[163,164] value=5 raw="5"
        property: Identifier[166,169] name="map"
```

## prints {"mode":"beautify"}: code

```
Array.prototype.slice = 1;
console.log([1, 2, 3].slice);
Object.defineProperty(
  Array.prototype,
  "map",
  {
    get: function () {
      return this;
    },
  }
);
console.log([4, 5].map);
```

## prints {"mode":"minify"}: code

```
Array.prototype.slice=1;console.log([1,2,3].slice);Object.defineProperty(Array.prototype,"map",{get:function(){return this}});console.log([4,5].map);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype.slice=1,console.log([1,2,3].slice),Object.defineProperty(Array.prototype,"map",{get:function(){return this}}),console.log([4,5].map);
```

## prints {"mode":"copy"}: code

```
Array.prototype.slice = 1;
console.log([1, 2, 3].slice);
Object.defineProperty(Array.prototype, "map", {
	get: function () {
		return this;
	}
});
console.log([4, 5].map);

```
