## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] num[11,12] ,[12,13] name[13,18] =[18,19] num[19,20] ;[20,21] if[21,23] ([23,24] ([24,25] ++/--[25,27] name[27,32] ,[32,33] false[33,38] )[38,39] )[39,40] {[40,41] if[41,43] ([43,44] name[44,49] )[49,50] var[50,53] name[54,60] =[60,61] num[61,62] }[62,63] name[63,70] .[70,71] name[71,74] ([74,75] name[75,81] ,[81,82] name[82,87] )[87,88] ;[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations[0]: VariableDeclarator[4,12]
      id: Identifier[4,10] name="ignore"
      init: Literal[11,12] value=7 raw="7"
    declarations[1]: VariableDeclarator[13,20]
      id: Identifier[13,18] name="count"
      init: Literal[19,20] value=2 raw="2"
  body[1]: IfStatement[21,63]
    test: SequenceExpression[25,38]
      expressions[0]: UpdateExpression[25,32] prefix operator="--"
        argument: Identifier[27,32] name="count"
      expressions[1]: Literal[33,38] value=false raw="false"
    consequent: BlockStatement[40,63]
      body: IfStatement[41,62]
        test: Identifier[44,49] name="count"
        consequent: VariableDeclaration[50,62] kind="var"
          declarations: VariableDeclarator[54,62]
            id: Identifier[54,60] name="ignore"
            init: Literal[61,62] value=0 raw="0"
  body[2]: ExpressionStatement[63,89]
    expression: CallExpression[63,88]
      callee: MemberExpression[63,74]
        object: Identifier[63,70] name="console"
        property: Identifier[71,74] name="log"
      arguments[0]: Identifier[75,81] name="ignore"
      arguments[1]: Identifier[82,87] name="count"
```

## prints {"mode":"beautify"}: code

```
var ignore = 7, count = 2;
if (--count, false) {
  if (count) var ignore = 0;
}
console.log(ignore, count);
```

## prints {"mode":"minify"}: code

```
var ignore=7,count=2;if(--count,false){if(count)var ignore=0}console.log(ignore,count);
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
var ignore=7,count=2;--count;console.log(ignore,count);
```

## prints {"mode":"copy"}: code

```
var ignore=7,count=2;if((--count,false)){if(count)var ignore=0}console.log(ignore,count);

```
