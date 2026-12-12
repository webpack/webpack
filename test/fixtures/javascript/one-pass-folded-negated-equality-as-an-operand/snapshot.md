## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,16] ;[16,17] name[18,25] .[25,26] name[26,29] ([29,30] ++/--[30,32] name[32,33] +/-[34,35] ([36,37] num[37,38] ?[39,40] !/~[41,42] ([42,43] name[43,44] ==/!=/===/!==[45,48] num[49,50] )[50,51] :[52,53] num[54,55] )[55,56] ,[56,57] ++/--[58,60] name[60,61] +/-[62,63] ([64,65] num[65,66] &&[67,69] !/~[70,71] ([71,72] name[72,73] ==/!=/===/!==[74,77] num[78,79] )[79,80] )[80,81] ,[81,82] num[83,84] ?[85,86] !/~[87,88] ([88,89] name[89,90] ==/!=/===/!==[91,94] num[95,96] )[96,97] :[98,99] num[100,101] )[101,102] ;[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="b"
      init: Literal[8,9] value=5 raw="5"
  body[1]: VariableDeclaration[11,17] kind="var"
    declarations: VariableDeclarator[15,16]
      id: Identifier[15,16] name="n"
  body[2]: ExpressionStatement[18,103]
    expression: CallExpression[18,102]
      callee: MemberExpression[18,29]
        object: Identifier[18,25] name="console"
        property: Identifier[26,29] name="log"
      arguments[0]: BinaryExpression[30,56] operator="+"
        left: UpdateExpression[30,33] prefix operator="--"
          argument: Identifier[32,33] name="b"
        right: ConditionalExpression[37,55]
          test: Literal[37,38] value=1 raw="1"
          consequent: UnaryExpression[41,51] prefix operator="!"
            argument: BinaryExpression[43,50] operator="!=="
              left: Identifier[43,44] name="n"
              right: Literal[49,50] value=1 raw="1"
          alternate: Literal[54,55] value=0 raw="0"
      arguments[1]: BinaryExpression[58,81] operator="+"
        left: UpdateExpression[58,61] prefix operator="--"
          argument: Identifier[60,61] name="b"
        right: LogicalExpression[65,80] operator="&&"
          left: Literal[65,66] value=1 raw="1"
          right: UnaryExpression[70,80] prefix operator="!"
            argument: BinaryExpression[72,79] operator="!=="
              left: Identifier[72,73] name="n"
              right: Literal[78,79] value=1 raw="1"
      arguments[2]: ConditionalExpression[83,101]
        test: Literal[83,84] value=1 raw="1"
        consequent: UnaryExpression[87,97] prefix operator="!"
          argument: BinaryExpression[89,96] operator="!=="
            left: Identifier[89,90] name="n"
            right: Literal[95,96] value=1 raw="1"
        alternate: Literal[100,101] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var b = 5;
var n;
console.log(
  --b + (1 ? !(n !== 1) : 0),
  --b + (1 && !(n !== 1)),
  1 ? !(n !== 1) : 0
);
```

## prints {"mode":"minify"}: code

```
var b=5;var n;console.log(--b+(1?!(n!==1):0),--b+(1&&!(n!==1)),1?!(n!==1):0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var b=5,n;console.log(--b+!(n!==1),--b+!(n!==1),n===1);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var b=5,n;console.log(--b+!(n!==1),--b+!(n!==1),n===1);
```

## prints {"mode":"copy"}: code

```
var b = 5;
var n;
console.log(--b + (1 ? !(n !== 1) : 0), --b + (1 && !(n !== 1)), 1 ? !(n !== 1) : 0);

```
