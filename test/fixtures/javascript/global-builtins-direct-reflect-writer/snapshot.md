## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,16] ,[16,17] string[18,23|19,22]="abs" ,[23,24] function[25,33] ([34,35] )[35,36] {[37,38] return[39,45] num[46,48] ;[48,49] }[50,51] )[51,52] ;[52,53] name[54,61] .[61,62] name[62,65] ([65,66] name[66,70] .[70,71] name[71,74] ([74,75] +/-[75,76] num[76,77] )[77,78] )[78,79] ;[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: ExpressionStatement[0,53]
    expression: CallExpression[0,52]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="Reflect"
        property: Identifier[8,11] name="set"
      arguments[0]: Identifier[12,16] name="Math"
      arguments[1]: Literal[18,23] value="abs" raw="'abs'"
      arguments[2]: FunctionExpression[25,51]
        body: BlockStatement[37,51]
          body: ReturnStatement[39,49]
            argument: Literal[46,48] value=99 raw="99"
  body[1]: ExpressionStatement[54,80]
    expression: CallExpression[54,79]
      callee: MemberExpression[54,65]
        object: Identifier[54,61] name="console"
        property: Identifier[62,65] name="log"
      arguments: CallExpression[66,78]
        callee: MemberExpression[66,74]
          object: Identifier[66,70] name="Math"
          property: Identifier[71,74] name="abs"
        arguments: UnaryExpression[75,77] prefix operator="-"
          argument: Literal[76,77] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Reflect.set(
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
Reflect.set(Math,"abs",function(){return 99});console.log(Math.abs(-1));
```

## prints {"mode":"copy"}: code

```
Reflect.set(Math, 'abs', function () { return 99; }); console.log(Math.abs(-1));

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
Reflect.set(Math,"abs",function(){return 99}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
Reflect.set(Math,"abs",function(){return 99}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
Reflect.set(Math,`abs`,function(){return 99}),console.log(Math.abs(-1));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
Reflect.set(Math,`abs`,function(){return 99}),console.log(Math.abs(-1));
```
