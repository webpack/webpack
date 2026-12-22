## tokenizes: tokens

```
name[0,4] ([4,5] string[5,52|6,51]="Number.prototype.toFixed=function(){return 0}" )[52,53] ;[53,54] name[54,61] .[61,62] name[62,65] ([65,66] ([66,67] num[67,68] )[68,69] .[69,70] name[70,77] ([77,78] +/-[78,79] num[79,80] )[80,81] )[81,82] ;[82,83] name[83,90] .[90,91] name[91,94] ([94,95] string[95,101|96,100]="tail" )[101,102] ;[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: ExpressionStatement[0,54]
    expression: CallExpression[0,53]
      callee: Identifier[0,4] name="eval"
      arguments: Literal[5,52] value="Number.prototype.toFixed=function(){return 0}" raw="\"Number.prototype.toFixed=function(){return 0}\""
  body[1]: ExpressionStatement[54,83]
    expression: CallExpression[54,82]
      callee: MemberExpression[54,65]
        object: Identifier[54,61] name="console"
        property: Identifier[62,65] name="log"
      arguments: CallExpression[66,81]
        callee: MemberExpression[66,77]
          object: Literal[67,68] value=1 raw="1"
          property: Identifier[70,77] name="toFixed"
        arguments: UnaryExpression[78,80] prefix operator="-"
          argument: Literal[79,80] value=1 raw="1"
  body[2]: ExpressionStatement[83,103]
    expression: CallExpression[83,102]
      callee: MemberExpression[83,94]
        object: Identifier[83,90] name="console"
        property: Identifier[91,94] name="log"
      arguments: Literal[95,101] value="tail" raw="\"tail\""
```

## prints {"mode":"beautify"}: code

```
eval("Number.prototype.toFixed=function(){return 0}");
console.log(1..toFixed(-1));
console.log("tail");
```

## prints {"mode":"minify"}: code

```
eval("Number.prototype.toFixed=function(){return 0}");console.log(1..toFixed(-1));console.log("tail");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
eval("Number.prototype.toFixed=function(){return 0}"),console.log(1..toFixed(-1)),console.log("tail");
```

## prints {"mode":"copy"}: code

```
eval("Number.prototype.toFixed=function(){return 0}");console.log((1).toFixed(-1));console.log("tail");

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
eval("Number.prototype.toFixed=function(){return 0}"),console.log(1..toFixed(-1)),console.log("tail");
```
