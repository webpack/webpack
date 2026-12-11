## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,13] ;[13,14] name[14,15] .[15,16] name[16,25] .[25,26] name[26,30] =[30,31] ([31,32] )[32,33] =>[33,35] string[35,38|36,37]="x" ;[38,39] name[39,40] =[40,41] [[41,42] num[42,43] ][43,44] +/-[44,45] string[45,47|46,46]="" end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,7] name="A"
      init: Identifier[8,13] name="Array"
  body[1]: ExpressionStatement[14,39]
    expression: AssignmentExpression[14,38] operator="="
      left: MemberExpression[14,30]
        object: MemberExpression[14,25]
          object: Identifier[14,15] name="A"
          property: Identifier[16,25] name="prototype"
        property: Identifier[26,30] name="join"
      right: ArrowFunctionExpression[31,38] expression
        body: Literal[35,38] value="x" raw="\"x\""
  body[2]: ExpressionStatement[39,47]
    expression: AssignmentExpression[39,47] operator="="
      left: Identifier[39,40] name="a"
      right: BinaryExpression[41,47] operator="+"
        left: ArrayExpression[41,44]
          elements: Literal[42,43] value=1 raw="1"
        right: Literal[45,47] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
const A = Array;
A.prototype.join = () => "x";
a = [1] + "";
```

## prints {"mode":"minify"}: code

```
const A=Array;A.prototype.join=()=>"x";a=[1]+"";
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
const A=Array;A.prototype.join=()=>"x",a=[1]+"";
```

## prints {"mode":"copy"}: code

```
const A=Array;A.prototype.join=()=>"x";a=[1]+""
```
