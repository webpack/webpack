## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[19,22] name[23,32] =[33,34] null[35,39] ;[39,40] var[45,48] name[49,50] =[51,52] {[53,54] name[55,64] }[65,66] ;[66,67] name[72,79] .[79,80] name[80,83] ([83,84] name[93,99] .[99,100] name[100,114] ([114,115] name[115,116] )[116,117] ==/!=/===/!==[118,121] name[122,128] .[128,129] name[129,138] ,[138,139] name[148,154] .[154,155] name[155,164] .[164,165] name[165,179] .[179,180] name[180,184] ([184,185] name[185,186] ,[186,187] string[188,199|189,198]="__proto__" )[199,200] ,[200,201] name[210,211] .[211,212] name[212,221] ==/!=/===/!==[222,225] null[226,230] )[235,236] ;[236,237] }[238,239] )[239,240] ([240,241] )[241,242] ;[242,243] end=243
```

## parses: tree

```
Program[0,243] sourceType="module"
  body: ExpressionStatement[0,243]
    expression: CallExpression[0,242]
      callee: FunctionExpression[1,239]
        body: BlockStatement[13,239]
          body[0]: VariableDeclaration[19,40] kind="var"
            declarations: VariableDeclarator[23,39]
              id: Identifier[23,32] name="__proto__"
              init: Literal[35,39] raw="null"
          body[1]: VariableDeclaration[45,67] kind="var"
            declarations: VariableDeclarator[49,66]
              id: Identifier[49,50] name="o"
              init: ObjectExpression[53,66]
                properties: Property[55,64] shorthand kind="init"
                  key: Identifier[55,64] name="__proto__"
                  value: Identifier[55,64] name="__proto__"
          body[2]: ExpressionStatement[72,237]
            expression: CallExpression[72,236]
              callee: MemberExpression[72,83]
                object: Identifier[72,79] name="console"
                property: Identifier[80,83] name="log"
              arguments[0]: BinaryExpression[93,138] operator="==="
                left: CallExpression[93,117]
                  callee: MemberExpression[93,114]
                    object: Identifier[93,99] name="Object"
                    property: Identifier[100,114] name="getPrototypeOf"
                  arguments: Identifier[115,116] name="o"
                right: MemberExpression[122,138]
                  object: Identifier[122,128] name="Object"
                  property: Identifier[129,138] name="prototype"
              arguments[1]: CallExpression[148,200]
                callee: MemberExpression[148,184]
                  object: MemberExpression[148,179]
                    object: MemberExpression[148,164]
                      object: Identifier[148,154] name="Object"
                      property: Identifier[155,164] name="prototype"
                    property: Identifier[165,179] name="hasOwnProperty"
                  property: Identifier[180,184] name="call"
                arguments[0]: Identifier[185,186] name="o"
                arguments[1]: Literal[188,199] value="__proto__" raw="\"__proto__\""
              arguments[2]: BinaryExpression[210,230] operator="==="
                left: MemberExpression[210,221]
                  object: Identifier[210,211] name="o"
                  property: Identifier[212,221] name="__proto__"
                right: Literal[226,230] raw="null"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var __proto__ = null;
    var o = { ["__proto__"]: __proto__ };
    console.log(
      Object.getPrototypeOf(o) === Object.prototype,
      Object.prototype.hasOwnProperty.call(o, "__proto__"),
      o.__proto__ === null
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var __proto__=null;var o={["__proto__"]:__proto__};console.log(Object.getPrototypeOf(o)===Object.prototype,Object.prototype.hasOwnProperty.call(o,"__proto__"),o.__proto__===null)})();
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
!function(){var o={[`__proto__`]:null};console.log(Object.getPrototypeOf(o)===Object.prototype,Object.prototype.hasOwnProperty.call(o,`__proto__`),o.__proto__===null)}();
```

## prints {"mode":"copy"}: code

```
(function () {
    var __proto__ = null;
    var o = { __proto__ };
    console.log(
        Object.getPrototypeOf(o) === Object.prototype,
        Object.prototype.hasOwnProperty.call(o, "__proto__"),
        o.__proto__ === null
    );
})();
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"ecma":2020}: code

```
!function(){var o={[`__proto__`]:null};console.log(Object.getPrototypeOf(o)===Object.prototype,Object.prototype.hasOwnProperty.call(o,`__proto__`),o.__proto__===null)}();
```
