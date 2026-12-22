## tokenizes: tokens

```
name[0,8] ([8,9] string[9,56|10,55]="Number.prototype.toFixed=function(){return 9}" )[56,57] ([57,58] )[58,59] ;[59,60] name[60,67] .[67,68] name[68,71] ([71,72] ([72,73] num[73,74] )[74,75] .[75,76] name[76,83] ([83,84] +/-[84,85] num[85,86] )[86,87] )[87,88] ;[88,89] name[89,96] .[96,97] name[97,100] ([100,101] string[101,107|102,106]="tail" )[107,108] ;[108,109] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body[0]: ExpressionStatement[0,60]
    expression: CallExpression[0,59]
      callee: CallExpression[0,57]
        callee: Identifier[0,8] name="Function"
        arguments: Literal[9,56] value="Number.prototype.toFixed=function(){return 9}" raw="\"Number.prototype.toFixed=function(){return 9}\""
  body[1]: ExpressionStatement[60,89]
    expression: CallExpression[60,88]
      callee: MemberExpression[60,71]
        object: Identifier[60,67] name="console"
        property: Identifier[68,71] name="log"
      arguments: CallExpression[72,87]
        callee: MemberExpression[72,83]
          object: Literal[73,74] value=1 raw="1"
          property: Identifier[76,83] name="toFixed"
        arguments: UnaryExpression[84,86] prefix operator="-"
          argument: Literal[85,86] value=1 raw="1"
  body[2]: ExpressionStatement[89,109]
    expression: CallExpression[89,108]
      callee: MemberExpression[89,100]
        object: Identifier[89,96] name="console"
        property: Identifier[97,100] name="log"
      arguments: Literal[101,107] value="tail" raw="\"tail\""
```

## prints {"mode":"beautify"}: code

```
Function("Number.prototype.toFixed=function(){return 9}")();
console.log(1..toFixed(-1));
console.log("tail");
```

## prints {"mode":"minify"}: code

```
Function("Number.prototype.toFixed=function(){return 9}")();console.log(1..toFixed(-1));console.log("tail");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Function("Number.prototype.toFixed=function(){return 9}")(),console.log(1..toFixed(-1)),console.log("tail");
```

## prints {"mode":"copy"}: code

```
Function("Number.prototype.toFixed=function(){return 9}")();console.log((1).toFixed(-1));console.log("tail");

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
Function("Number.prototype.toFixed=function(){return 9}")(),console.log(1..toFixed(-1)),console.log("tail");
```
