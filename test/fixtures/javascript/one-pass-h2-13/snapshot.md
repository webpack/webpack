## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] return[17,23] [[24,25] [[25,26] name[26,27] +/-[28,29] string[30,34|31,33]="\u0000" ,[34,35] string[36,39|37,38]="1" ][39,40] .[40,41] name[41,45] ([45,46] string[46,48|47,47]="" )[48,49] ,[49,50] [[51,52] name[52,53] +/-[54,55] string[56,60|57,59]="\u0000" ,[60,61] string[62,65|63,64]="x" ][65,66] .[66,67] name[67,71] ([71,72] string[72,74|73,73]="" )[74,75] ][75,76] ;[76,77] }[78,79] name[80,87] .[87,88] name[88,91] ([91,92] name[92,96] .[96,97] name[97,106] ([106,107] name[107,108] ([108,109] num[109,110] )[110,111] )[111,112] )[112,113] ;[113,114] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: FunctionDeclaration[0,79]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,79]
      body: ReturnStatement[17,77]
        argument: ArrayExpression[24,76]
          elements[0]: CallExpression[25,49]
            callee: MemberExpression[25,45]
              object: ArrayExpression[25,40]
                elements[0]: BinaryExpression[26,34] operator="+"
                  left: Identifier[26,27] name="a"
                  right: Literal[30,34] value="\u0000" raw="\"\\0\""
                elements[1]: Literal[36,39] value="1" raw="\"1\""
              property: Identifier[41,45] name="join"
            arguments: Literal[46,48] raw="\"\""
          elements[1]: CallExpression[51,75]
            callee: MemberExpression[51,71]
              object: ArrayExpression[51,66]
                elements[0]: BinaryExpression[52,60] operator="+"
                  left: Identifier[52,53] name="a"
                  right: Literal[56,60] value="\u0000" raw="\"\\0\""
                elements[1]: Literal[62,65] value="x" raw="\"x\""
              property: Identifier[67,71] name="join"
            arguments: Literal[72,74] raw="\"\""
  body[1]: ExpressionStatement[80,114]
    expression: CallExpression[80,113]
      callee: MemberExpression[80,91]
        object: Identifier[80,87] name="console"
        property: Identifier[88,91] name="log"
      arguments: CallExpression[92,112]
        callee: MemberExpression[92,106]
          object: Identifier[92,96] name="JSON"
          property: Identifier[97,106] name="stringify"
        arguments: CallExpression[107,111]
          callee: Identifier[107,108] name="f"
          arguments: Literal[109,110] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [[a + "\0", "1"].join(""), [a + "\0", "x"].join("")];
}
console.log(JSON.stringify(f(1)));
```

## prints {"mode":"minify"}: code

```
function f(a){return[[a+"\0","1"].join(""),[a+"\0","x"].join("")]}console.log(JSON.stringify(f(1)));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a){return[[a+"\0","1"].join(""),a+"\0x"]}console.log(JSON.stringify(f(1)));
```

## prints {"mode":"copy"}: code

```
function f(a) {
	return [[a + "\0", "1"].join(""), [a + "\0", "x"].join("")];
}
console.log(JSON.stringify(f(1)));

```
