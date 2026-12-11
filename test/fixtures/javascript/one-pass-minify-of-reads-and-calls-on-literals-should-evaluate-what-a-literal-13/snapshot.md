## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] [[21,22] name[22,23] +/-[23,24] string[24,28|25,27]="\u0000" ,[28,29] string[29,32|30,31]="1" ][32,33] .[33,34] name[34,38] ([38,39] string[39,41|40,40]="" )[41,42] ,[42,43] name[43,44] +/-[44,45] string[45,50|46,49]="\u0000x" ][50,51] }[51,52] name[52,59] .[59,60] name[60,63] ([63,64] name[64,68] .[68,69] name[69,78] ([78,79] name[79,80] ([80,81] num[81,82] )[82,83] )[83,84] )[84,85] ;[85,86] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,52]
      body: ReturnStatement[14,51]
        argument: ArrayExpression[20,51]
          elements[0]: CallExpression[21,42]
            callee: MemberExpression[21,38]
              object: ArrayExpression[21,33]
                elements[0]: BinaryExpression[22,28] operator="+"
                  left: Identifier[22,23] name="a"
                  right: Literal[24,28] value="\u0000" raw="\"\\0\""
                elements[1]: Literal[29,32] value="1" raw="\"1\""
              property: Identifier[34,38] name="join"
            arguments: Literal[39,41] raw="\"\""
          elements[1]: BinaryExpression[43,50] operator="+"
            left: Identifier[43,44] name="a"
            right: Literal[45,50] value="\u0000x" raw="\"\\0x\""
  body[1]: ExpressionStatement[52,86]
    expression: CallExpression[52,85]
      callee: MemberExpression[52,63]
        object: Identifier[52,59] name="console"
        property: Identifier[60,63] name="log"
      arguments: CallExpression[64,84]
        callee: MemberExpression[64,78]
          object: Identifier[64,68] name="JSON"
          property: Identifier[69,78] name="stringify"
        arguments: CallExpression[79,83]
          callee: Identifier[79,80] name="f"
          arguments: Literal[81,82] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [[a + "\0", "1"].join(""), a + "\0x"];
}
console.log(JSON.stringify(f(1)));
```

## prints {"mode":"minify"}: code

```
function f(a){return[[a+"\0","1"].join(""),a+"\0x"]}console.log(JSON.stringify(f(1)));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a){return[[a+"\0","1"].join(""),a+"\0x"]}console.log(JSON.stringify(f(1)));
```

## prints {"mode":"copy"}: code

```
function f(a){return[[a+"\0","1"].join(""),a+"\0x"]}console.log(JSON.stringify(f(1)));
```
