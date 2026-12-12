## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] return[17,23] [[24,25] [[25,26] name[26,27] +/-[28,29] string[30,33|31,32]="$" ,[33,34] string[35,43|36,42]="{oops}" ][43,44] .[44,45] name[45,49] ([49,50] string[50,52|51,51]="" )[52,53] ,[53,54] [[55,56] name[56,57] +/-[58,59] string[60,63|61,62]="a" ,[63,64] string[65,70|66,69]="{b}" ][70,71] .[71,72] name[72,76] ([76,77] string[77,79|78,78]="" )[79,80] ][80,81] ;[81,82] }[83,84] name[85,92] .[92,93] name[93,96] ([96,97] name[97,98] ([98,99] num[99,100] )[100,101] )[101,102] ;[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: FunctionDeclaration[0,84]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,84]
      body: ReturnStatement[17,82]
        argument: ArrayExpression[24,81]
          elements[0]: CallExpression[25,53]
            callee: MemberExpression[25,49]
              object: ArrayExpression[25,44]
                elements[0]: BinaryExpression[26,33] operator="+"
                  left: Identifier[26,27] name="x"
                  right: Literal[30,33] value="$" raw="\"$\""
                elements[1]: Literal[35,43] value="{oops}" raw="\"{oops}\""
              property: Identifier[45,49] name="join"
            arguments: Literal[50,52] raw="\"\""
          elements[1]: CallExpression[55,80]
            callee: MemberExpression[55,76]
              object: ArrayExpression[55,71]
                elements[0]: BinaryExpression[56,63] operator="+"
                  left: Identifier[56,57] name="x"
                  right: Literal[60,63] value="a" raw="\"a\""
                elements[1]: Literal[65,70] value="{b}" raw="\"{b}\""
              property: Identifier[72,76] name="join"
            arguments: Literal[77,79] raw="\"\""
  body[1]: ExpressionStatement[85,103]
    expression: CallExpression[85,102]
      callee: MemberExpression[85,96]
        object: Identifier[85,92] name="console"
        property: Identifier[93,96] name="log"
      arguments: CallExpression[97,101]
        callee: Identifier[97,98] name="f"
        arguments: Literal[99,100] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  return [[x + "$", "{oops}"].join(""), [x + "a", "{b}"].join("")];
}
console.log(f(1));
```

## prints {"mode":"minify"}: code

```
function f(x){return[[x+"$","{oops}"].join(""),[x+"a","{b}"].join("")]}console.log(f(1));
```

## prints {"mode":"minify","compress":{},"ecma":2015,"mangle":false}: code

```
function f(x){return[[x+`$`,`{oops}`].join(``),x+`a{b}`]}console.log(f(1));
```

## prints {"mode":"copy"}: code

```
function f(x) {
	return [[x + "$", "{oops}"].join(""), [x + "a", "{b}"].join("")];
}
console.log(f(1));

```
