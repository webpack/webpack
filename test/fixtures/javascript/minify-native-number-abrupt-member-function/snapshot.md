## tokenizes: tokens

```
this[0,4] .[4,5] name[5,13] ([13,14] string[14,62|15,61]="Number.prototype.toFixed=function(){return 11}" )[62,63] ([63,64] )[64,65] ;[65,66] name[66,73] .[73,74] name[74,77] ([77,78] ([78,79] num[79,80] )[80,81] .[81,82] name[82,89] ([89,90] +/-[90,91] num[91,92] )[92,93] )[93,94] ;[94,95] name[95,102] .[102,103] name[103,106] ([106,107] string[107,113|108,112]="tail" )[113,114] ;[114,115] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body[0]: ExpressionStatement[0,66]
    expression: CallExpression[0,65]
      callee: CallExpression[0,63]
        callee: MemberExpression[0,13]
          object: ThisExpression[0,4]
          property: Identifier[5,13] name="Function"
        arguments: Literal[14,62] value="Number.prototype.toFixed=function(){return 11}" raw="\"Number.prototype.toFixed=function(){return 11}\""
  body[1]: ExpressionStatement[66,95]
    expression: CallExpression[66,94]
      callee: MemberExpression[66,77]
        object: Identifier[66,73] name="console"
        property: Identifier[74,77] name="log"
      arguments: CallExpression[78,93]
        callee: MemberExpression[78,89]
          object: Literal[79,80] value=1 raw="1"
          property: Identifier[82,89] name="toFixed"
        arguments: UnaryExpression[90,92] prefix operator="-"
          argument: Literal[91,92] value=1 raw="1"
  body[2]: ExpressionStatement[95,115]
    expression: CallExpression[95,114]
      callee: MemberExpression[95,106]
        object: Identifier[95,102] name="console"
        property: Identifier[103,106] name="log"
      arguments: Literal[107,113] value="tail" raw="\"tail\""
```

## prints {"mode":"beautify"}: code

```
this.Function("Number.prototype.toFixed=function(){return 11}")();
console.log(1..toFixed(-1));
console.log("tail");
```

## prints {"mode":"minify"}: code

```
this.Function("Number.prototype.toFixed=function(){return 11}")();console.log(1..toFixed(-1));console.log("tail");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
this.Function("Number.prototype.toFixed=function(){return 11}")(),console.log(1..toFixed(-1)),console.log("tail");
```

## prints {"mode":"copy"}: code

```
this.Function("Number.prototype.toFixed=function(){return 11}")();console.log((1).toFixed(-1));console.log("tail");

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
this.Function("Number.prototype.toFixed=function(){return 11}")(),console.log(1..toFixed(-1)),console.log("tail");
```
