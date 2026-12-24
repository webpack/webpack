## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,26] ,[26,27] string[28,33|29,32]="abs" ,[33,34] {[35,36] name[37,42] :[42,43] function[44,52] ([53,54] )[54,55] {[56,57] return[58,64] num[65,67] ;[67,68] }[69,70] }[71,72] )[72,73] ;[73,74] name[75,82] .[82,83] name[83,86] ([86,87] name[87,91] .[91,92] name[92,95] ([95,96] +/-[96,97] num[97,98] )[98,99] )[99,100] ;[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body[0]: ExpressionStatement[0,74]
    expression: CallExpression[0,73]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: Identifier[22,26] name="Math"
      arguments[1]: Literal[28,33] value="abs" raw="'abs'"
      arguments[2]: ObjectExpression[35,72]
        properties: Property[37,70] kind="init"
          key: Identifier[37,42] name="value"
          value: FunctionExpression[44,70]
            body: BlockStatement[56,70]
              body: ReturnStatement[58,68]
                argument: Literal[65,67] value=99 raw="99"
  body[1]: ExpressionStatement[75,101]
    expression: CallExpression[75,100]
      callee: MemberExpression[75,86]
        object: Identifier[75,82] name="console"
        property: Identifier[83,86] name="log"
      arguments: CallExpression[87,99]
        callee: MemberExpression[87,95]
          object: Identifier[87,91] name="Math"
          property: Identifier[92,95] name="abs"
        arguments: UnaryExpression[96,98] prefix operator="-"
          argument: Literal[97,98] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(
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
Object.defineProperty(Math,"abs",{value:function(){return 99}});console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(Math, 'abs', { value: function () { return 99; } }); console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
Object.defineProperty(Math,"abs",{value:function(){return 99}}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
Object.defineProperty(Math,"abs",{value:function(){return 99}}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
Object.defineProperty(Math,"abs",{value:function(){return 99}}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
Object.defineProperty(Math,"abs",{value:function(){return 99}}),console.log(Math.abs(-1));
```
