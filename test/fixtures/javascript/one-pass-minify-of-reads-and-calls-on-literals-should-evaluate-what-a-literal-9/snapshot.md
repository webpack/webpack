## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,20] =[20,21] function[21,29] ([29,30] )[30,31] {[31,32] return[32,38] string[38,47|39,46]="patched" }[47,48] ;[48,49] function[49,57] name[58,59] ([59,60] name[60,61] )[61,62] {[62,63] return[63,69] [[69,70] +/-[70,71] name[71,72] ,[72,73] string[73,76|74,75]="a" ][76,77] .[77,78] name[78,82] ([82,83] string[83,85|84,84]="" )[85,86] }[86,87] name[87,94] .[94,95] name[95,98] ([98,99] name[99,100] ([100,101] num[101,102] )[102,103] )[103,104] ;[104,105] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ExpressionStatement[0,49]
    expression: AssignmentExpression[0,48] operator="="
      left: MemberExpression[0,20]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,20] name="join"
      right: FunctionExpression[21,48]
        body: BlockStatement[31,48]
          body: ReturnStatement[32,47]
            argument: Literal[38,47] value="patched" raw="\"patched\""
  body[1]: FunctionDeclaration[49,87]
    id: Identifier[58,59] name="f"
    params: Identifier[60,61] name="x"
    body: BlockStatement[62,87]
      body: ReturnStatement[63,86]
        argument: CallExpression[69,86]
          callee: MemberExpression[69,82]
            object: ArrayExpression[69,77]
              elements[0]: UnaryExpression[70,72] prefix operator="+"
                argument: Identifier[71,72] name="x"
              elements[1]: Literal[73,76] value="a" raw="\"a\""
            property: Identifier[78,82] name="join"
          arguments: Literal[83,85] raw="\"\""
  body[2]: ExpressionStatement[87,105]
    expression: CallExpression[87,104]
      callee: MemberExpression[87,98]
        object: Identifier[87,94] name="console"
        property: Identifier[95,98] name="log"
      arguments: CallExpression[99,103]
        callee: Identifier[99,100] name="f"
        arguments: Literal[101,102] value=1 raw="1"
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
Array.prototype.join=function(){return"patched"};function f(x){return[+x,"a"].join("")}console.log(f(1));
```
