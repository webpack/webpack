## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] num[12,13] ,[13,14] num[15,16] ][16,17] ;[17,18] name[19,23] [[23,24] name[24,30] .[30,31] name[31,39] ][39,40] =[41,42] function[43,51] *[51,52] ([53,54] )[54,55] {[56,57] name[59,66] .[66,67] name[67,70] ([70,71] string[71,85|72,84]="own-iterator" )[85,86] ;[86,87] name[89,94] num[95,96] ;[96,97] name[99,104] num[105,106] ;[106,107] }[108,109] ;[109,110] name[111,118] .[118,119] name[119,122] ([122,123] [[123,124] ...[124,127] name[127,131] ,[131,132] num[133,134] ][134,135] [[135,136] num[136,137] ][137,138] )[138,139] ;[139,140] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,8] name="list"
      init: ArrayExpression[11,17]
        elements[0]: Literal[12,13] value=4 raw="4"
        elements[1]: Literal[15,16] value=5 raw="5"
  body[1]: ExpressionStatement[19,110]
    expression: AssignmentExpression[19,109] operator="="
      left: MemberExpression[19,40] computed
        object: Identifier[19,23] name="list"
        property: MemberExpression[24,39]
          object: Identifier[24,30] name="Symbol"
          property: Identifier[31,39] name="iterator"
      right: FunctionExpression[43,109] generator
        body: BlockStatement[56,109]
          body[0]: ExpressionStatement[59,87]
            expression: CallExpression[59,86]
              callee: MemberExpression[59,70]
                object: Identifier[59,66] name="console"
                property: Identifier[67,70] name="log"
              arguments: Literal[71,85] value="own-iterator" raw="\"own-iterator\""
          body[1]: ExpressionStatement[89,97]
            expression: YieldExpression[89,96]
              argument: Literal[95,96] value=9 raw="9"
          body[2]: ExpressionStatement[99,107]
            expression: YieldExpression[99,106]
              argument: Literal[105,106] value=8 raw="8"
  body[2]: ExpressionStatement[111,140]
    expression: CallExpression[111,139]
      callee: MemberExpression[111,122]
        object: Identifier[111,118] name="console"
        property: Identifier[119,122] name="log"
      arguments: MemberExpression[123,138] computed
        object: ArrayExpression[123,135]
          elements[0]: SpreadElement[124,131]
            argument: Identifier[127,131] name="list"
          elements[1]: Literal[133,134] value=2 raw="2"
        property: Literal[136,137] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var list = [4, 5];
list[Symbol.iterator] = function* () {
  console.log("own-iterator");
  yield 9;
  yield 8;
};
console.log([...list, 2][1]);
```

## prints {"mode":"minify"}: code

```
var list=[4,5];list[Symbol.iterator]=function*(){console.log("own-iterator");yield 9;yield 8};console.log([...list,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
var list=[4,5];list[Symbol.iterator]=function*(){console.log("own-iterator"),yield 9,yield 8},console.log([...list,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
var o=[4,5];o[Symbol.iterator]=function*(){console.log("own-iterator"),yield 9,yield 8},console.log([...o,2][1]);
```

## prints {"mode":"copy"}: code

```
var list = [4, 5];
list[Symbol.iterator] = function* () {
	console.log("own-iterator");
	yield 9;
	yield 8;
};
console.log([...list, 2][1]);

```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":false,"mangle":true}: code

```
var list=[4,5];list[Symbol.iterator]=function*(){console.log("own-iterator"),yield 9,yield 8},console.log([...list,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":true,"mangle":false}: code

```
var list=[4,5];list[Symbol.iterator]=function*(){console.log("own-iterator"),yield 9,yield 8},console.log([...list,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"script","module":true,"mangle":true}: code

```
var list=[4,5];list[Symbol.iterator]=function*(){console.log("own-iterator"),yield 9,yield 8},console.log([...list,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":false,"mangle":false}: code

```
var list=[4,5];list[Symbol.iterator]=function*(){console.log("own-iterator"),yield 9,yield 8},console.log([...list,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":false,"mangle":true}: code

```
var o=[4,5];o[Symbol.iterator]=function*(){console.log("own-iterator"),yield 9,yield 8},console.log([...o,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"sourceType":"module","module":true,"mangle":false}: code

```
var list=[4,5];list[Symbol.iterator]=function*(){console.log("own-iterator"),yield 9,yield 8},console.log([...list,2][1]);
```
