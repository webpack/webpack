## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,20] =[21,22] function[23,31] ([32,33] )[33,34] {[35,36] return[37,43] string[44,53|45,52]="patched" ;[53,54] }[55,56] ;[56,57] function[58,66] name[67,68] ([68,69] name[69,70] )[70,71] {[72,73] return[74,80] [[81,82] +/-[82,83] name[83,84] ,[84,85] string[86,89|87,88]="a" ][89,90] .[90,91] name[91,95] ([95,96] string[96,98|97,97]="" )[98,99] ;[99,100] }[101,102] name[103,110] .[110,111] name[111,114] ([114,115] name[115,116] ([116,117] num[117,118] )[118,119] )[119,120] ;[120,121] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body[0]: ExpressionStatement[0,57]
    expression: AssignmentExpression[0,56] operator="="
      left: MemberExpression[0,20]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,20] name="join"
      right: FunctionExpression[23,56]
        body: BlockStatement[35,56]
          body: ReturnStatement[37,54]
            argument: Literal[44,53] value="patched" raw="\"patched\""
  body[1]: FunctionDeclaration[58,102]
    id: Identifier[67,68] name="f"
    params: Identifier[69,70] name="x"
    body: BlockStatement[72,102]
      body: ReturnStatement[74,100]
        argument: CallExpression[81,99]
          callee: MemberExpression[81,95]
            object: ArrayExpression[81,90]
              elements[0]: UnaryExpression[82,84] prefix operator="+"
                argument: Identifier[83,84] name="x"
              elements[1]: Literal[86,89] value="a" raw="\"a\""
            property: Identifier[91,95] name="join"
          arguments: Literal[96,98] raw="\"\""
  body[2]: ExpressionStatement[103,121]
    expression: CallExpression[103,120]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments: CallExpression[115,119]
        callee: Identifier[115,116] name="f"
        arguments: Literal[117,118] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Array.prototype.join =
  function() {
    return "patched";
  };
function f(x) {
  return [+x, "a"].join("");
}
console.log(f(1));
```

## prints {"mode":"minify"}: code

```
Array.prototype.join=function(){return"patched"};function f(x){return[+x,"a"].join("")}console.log(f(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype.join=function(){return"patched"};function f(x){return[+x,"a"].join("")}console.log(f(1));
```

## prints {"mode":"copy"}: code

```
Array.prototype.join = function () { return "patched"; };
function f(x) { return [+x, "a"].join(""); }
console.log(f(1));

```
