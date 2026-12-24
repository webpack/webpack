## tokenizes: tokens

```
name[0,10] [[10,11] string[11,20|12,19]="Reflect" ][20,21] [[21,22] string[22,27|23,26]="set" ][27,28] ([28,29] name[29,33] ,[33,34] string[35,40|36,39]="abs" ,[40,41] function[42,50] ([51,52] )[52,53] {[54,55] return[56,62] num[63,65] ;[65,66] }[67,68] )[68,69] ;[69,70] name[71,78] .[78,79] name[79,82] ([82,83] name[83,87] .[87,88] name[88,91] ([91,92] +/-[92,93] num[93,94] )[94,95] )[95,96] ;[96,97] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: ExpressionStatement[0,70]
    expression: CallExpression[0,69]
      callee: MemberExpression[0,28] computed
        object: MemberExpression[0,21] computed
          object: Identifier[0,10] name="globalThis"
          property: Literal[11,20] value="Reflect" raw="'Reflect'"
        property: Literal[22,27] value="set" raw="'set'"
      arguments[0]: Identifier[29,33] name="Math"
      arguments[1]: Literal[35,40] value="abs" raw="'abs'"
      arguments[2]: FunctionExpression[42,68]
        body: BlockStatement[54,68]
          body: ReturnStatement[56,66]
            argument: Literal[63,65] value=99 raw="99"
  body[1]: ExpressionStatement[71,97]
    expression: CallExpression[71,96]
      callee: MemberExpression[71,82]
        object: Identifier[71,78] name="console"
        property: Identifier[79,82] name="log"
      arguments: CallExpression[83,95]
        callee: MemberExpression[83,91]
          object: Identifier[83,87] name="Math"
          property: Identifier[88,91] name="abs"
        arguments: UnaryExpression[92,94] prefix operator="-"
          argument: Literal[93,94] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
globalThis["Reflect"]["set"](
  Math,
  "abs",
  function () {
    return 99;
  }
);
console.log(Math.abs(-1));
```

## prints {"mode":"minify"}: code

```
globalThis["Reflect"]["set"](Math,"abs",function(){return 99});console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
globalThis['Reflect']['set'](Math, 'abs', function () { return 99; }); console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Reflect.set(Math,"abs",function(){return 99}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Reflect.set(Math,"abs",function(){return 99}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.Reflect.set(Math,`abs`,function(){return 99}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.Reflect.set(Math,`abs`,function(){return 99}),console.log(Math.abs(-1));
```
