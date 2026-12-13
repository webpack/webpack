## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,20] )[20,21] {[22,23] return[25,31] name[32,38] ==/!=/===/!==[39,41] null[42,46] ?[47,48] name[49,55] .[55,56] name[56,61] :[62,63] name[64,73] ;[73,74] }[75,76] function[77,85] name[86,90] ([90,91] name[91,97] )[97,98] {[99,100] if[102,104] ([105,106] name[106,112] ==/!=/===/!==[113,115] null[116,120] )[120,121] name[122,128] .[128,129] name[129,132] ([132,133] )[133,134] ;[134,135] }[136,137] name[138,142] ([142,143] {[143,144] name[145,148] :[148,149] function[150,158] ([159,160] )[160,161] {[162,163] name[164,171] .[171,172] name[172,175] ([175,176] string[176,181|177,180]="ran" )[181,182] ;[182,183] }[184,185] }[186,187] )[187,188] ;[188,189] name[190,194] ([194,195] null[195,199] )[199,200] ;[200,201] name[202,209] .[209,210] name[210,213] ([213,214] name[214,218] ([218,219] {[219,220] name[221,226] :[226,227] num[228,229] }[230,231] )[231,232] ,[232,233] name[234,238] ([238,239] null[239,243] )[243,244] )[244,245] ;[245,246] end=247
```

## parses: tree

```
Program[0,247] sourceType="module"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,13] name="read"
    params: Identifier[14,20] name="object"
    body: BlockStatement[22,76]
      body: ReturnStatement[25,74]
        argument: ConditionalExpression[32,73]
          test: BinaryExpression[32,46] operator="!="
            left: Identifier[32,38] name="object"
            right: Literal[42,46] raw="null"
          consequent: MemberExpression[49,61]
            object: Identifier[49,55] name="object"
            property: Identifier[56,61] name="value"
          alternate: Identifier[64,73] name="undefined"
  body[1]: FunctionDeclaration[77,137]
    id: Identifier[86,90] name="call"
    params: Identifier[91,97] name="object"
    body: BlockStatement[99,137]
      body: IfStatement[102,135]
        test: BinaryExpression[106,120] operator="!="
          left: Identifier[106,112] name="object"
          right: Literal[116,120] raw="null"
        consequent: ExpressionStatement[122,135]
          expression: CallExpression[122,134]
            callee: MemberExpression[122,132]
              object: Identifier[122,128] name="object"
              property: Identifier[129,132] name="run"
  body[2]: ExpressionStatement[138,189]
    expression: CallExpression[138,188]
      callee: Identifier[138,142] name="call"
      arguments: ObjectExpression[143,187]
        properties: Property[145,185] kind="init"
          key: Identifier[145,148] name="run"
          value: FunctionExpression[150,185]
            body: BlockStatement[162,185]
              body: ExpressionStatement[164,183]
                expression: CallExpression[164,182]
                  callee: MemberExpression[164,175]
                    object: Identifier[164,171] name="console"
                    property: Identifier[172,175] name="log"
                  arguments: Literal[176,181] value="ran" raw="\"ran\""
  body[3]: ExpressionStatement[190,201]
    expression: CallExpression[190,200]
      callee: Identifier[190,194] name="call"
      arguments: Literal[195,199] raw="null"
  body[4]: ExpressionStatement[202,246]
    expression: CallExpression[202,245]
      callee: MemberExpression[202,213]
        object: Identifier[202,209] name="console"
        property: Identifier[210,213] name="log"
      arguments[0]: CallExpression[214,232]
        callee: Identifier[214,218] name="read"
        arguments: ObjectExpression[219,231]
          properties: Property[221,229] kind="init"
            key: Identifier[221,226] name="value"
            value: Literal[228,229] value=1 raw="1"
      arguments[1]: CallExpression[234,244]
        callee: Identifier[234,238] name="read"
        arguments: Literal[239,243] raw="null"
```

## prints {"mode":"beautify"}: code

```
function read(object) {
  return object != null ? object.value : undefined;
}
function call(object) {
  if (object != null) object.run();
}
call(
  {
    run: function() {
      console.log("ran");
    }
  }
);
call(null);
console.log(read({ value: 1 }), read(null));
```

## prints {"mode":"minify"}: code

```
function read(object){return object!=null?object.value:undefined}function call(object){if(object!=null)object.run()}call({run:function(){console.log("ran")}});call(null);console.log(read({value:1}),read(null));
```

## prints {"mode":"minify","compress":{},"ecma":2019,"mangle":false}: code

```
function read(object){return object!=null?object.value:void 0}function call(object){object!=null&&object.run()}call({run:function(){console.log(`ran`)}}),call(null),console.log(read({value:1}),read(null));
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function read(object){return object?.value}function call(object){object?.run()}call({run:function(){console.log(`ran`)}}),call(null),console.log(read({value:1}),read(null));
```

## prints {"mode":"copy"}: code

```
function read(object) {
	return object != null ? object.value : undefined;
}
function call(object) {
	if (object != null) object.run();
}
call({ run: function () { console.log("ran"); } });
call(null);
console.log(read({ value: 1 }), read(null));

```
