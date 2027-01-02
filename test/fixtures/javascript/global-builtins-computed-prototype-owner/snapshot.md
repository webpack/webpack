## tokenizes: tokens

```
name[0,10] [[10,11] string[11,19|12,18]="String" ][19,20] [[20,21] string[21,32|22,31]="prototype" ][32,33] .[33,34] name[34,45] =[46,47] function[48,56] ([57,58] )[58,59] {[60,61] return[62,68] string[69,78|70,77]="patched" ;[78,79] }[80,81] ;[81,82] name[83,90] .[90,91] name[91,94] ([94,95] string[95,98|96,97]="A" .[98,99] name[99,110] ([110,111] )[111,112] )[112,113] ;[113,114] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: ExpressionStatement[0,82]
    expression: AssignmentExpression[0,81] operator="="
      left: MemberExpression[0,45]
        object: MemberExpression[0,33] computed
          object: MemberExpression[0,20] computed
            object: Identifier[0,10] name="globalThis"
            property: Literal[11,19] value="String" raw="'String'"
          property: Literal[21,32] value="prototype" raw="'prototype'"
        property: Identifier[34,45] name="toLowerCase"
      right: FunctionExpression[48,81]
        body: BlockStatement[60,81]
          body: ReturnStatement[62,79]
            argument: Literal[69,78] value="patched" raw="'patched'"
  body[1]: ExpressionStatement[83,114]
    expression: CallExpression[83,113]
      callee: MemberExpression[83,94]
        object: Identifier[83,90] name="console"
        property: Identifier[91,94] name="log"
      arguments: CallExpression[95,112]
        callee: MemberExpression[95,110]
          object: Literal[95,98] value="A" raw="'A'"
          property: Identifier[99,110] name="toLowerCase"
```

## prints {"mode":"beautify"}: code

```
globalThis["String"]["prototype"].toLowerCase = function () {
  return "patched";
};
console.log("A".toLowerCase());
```

## prints {"mode":"minify"}: code

```
globalThis["String"]["prototype"].toLowerCase=function(){return"patched"};console.log("A".toLowerCase());
```

## prints {"mode":"copy"}: code

```
globalThis['String']['prototype'].toLowerCase = function () { return 'patched'; }; console.log('A'.toLowerCase());

```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.String.prototype.toLowerCase=function(){return"patched"},console.log("A".toLowerCase());
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.String.prototype.toLowerCase=function(){return"patched"},console.log("A".toLowerCase());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"sourceType":"script"}: code

```
globalThis.String.prototype.toLowerCase=function(){return`patched`},console.log(`A`.toLowerCase());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true,"sourceType":"script"}: code

```
globalThis.String.prototype.toLowerCase=function(){return`patched`},console.log(`A`.toLowerCase());
```
