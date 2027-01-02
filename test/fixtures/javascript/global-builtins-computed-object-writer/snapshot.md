## tokenizes: tokens

```
name[0,10] [[10,11] string[11,19|12,18]="Object" ][19,20] .[20,21] name[21,35] ([35,36] name[36,40] ,[40,41] string[42,47|43,46]="abs" ,[47,48] {[49,50] name[51,56] :[56,57] function[58,66] ([67,68] )[68,69] {[70,71] return[72,78] num[79,81] ;[81,82] }[83,84] }[85,86] )[86,87] ;[87,88] name[89,96] .[96,97] name[97,100] ([100,101] name[101,105] .[105,106] name[106,109] ([109,110] +/-[110,111] num[111,112] )[112,113] )[113,114] ;[114,115] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body[0]: ExpressionStatement[0,88]
    expression: CallExpression[0,87]
      callee: MemberExpression[0,35]
        object: MemberExpression[0,20] computed
          object: Identifier[0,10] name="globalThis"
          property: Literal[11,19] value="Object" raw="'Object'"
        property: Identifier[21,35] name="defineProperty"
      arguments[0]: Identifier[36,40] name="Math"
      arguments[1]: Literal[42,47] value="abs" raw="'abs'"
      arguments[2]: ObjectExpression[49,86]
        properties: Property[51,84] kind="init"
          key: Identifier[51,56] name="value"
          value: FunctionExpression[58,84]
            body: BlockStatement[70,84]
              body: ReturnStatement[72,82]
                argument: Literal[79,81] value=99 raw="99"
  body[1]: ExpressionStatement[89,115]
    expression: CallExpression[89,114]
      callee: MemberExpression[89,100]
        object: Identifier[89,96] name="console"
        property: Identifier[97,100] name="log"
      arguments: CallExpression[101,113]
        callee: MemberExpression[101,109]
          object: Identifier[101,105] name="Math"
          property: Identifier[106,109] name="abs"
        arguments: UnaryExpression[110,112] prefix operator="-"
          argument: Literal[111,112] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
globalThis["Object"].defineProperty(
  Math,
  "abs",
  {
    value: function () {
      return 99;
    },
  }
);
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
globalThis["Object"].defineProperty(Math,"abs",{value:function(){return 99}});console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
globalThis['Object'].defineProperty(Math, 'abs', { value: function () { return 99; } }); console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Object.defineProperty(Math,"abs",{value:function(){return 99}}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Object.defineProperty(Math,"abs",{value:function(){return 99}}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Object.defineProperty(Math,`abs`,{value:function(){return 99}}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Object.defineProperty(Math,`abs`,{value:function(){return 99}}),console.log(Math.abs(-1));
```
