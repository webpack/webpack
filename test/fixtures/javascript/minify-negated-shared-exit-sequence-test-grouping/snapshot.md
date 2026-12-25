## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] !/~[17,18] ([18,19] name[19,26] .[26,27] name[27,30] ([30,31] string[31,37|32,36]="test" )[37,38] ,[38,39] name[39,40] )[40,41] )[41,42] return[42,48] this[49,53] ;[53,54] name[54,61] .[61,62] name[62,65] ([65,66] string[66,71|67,70]="one" )[71,72] ;[72,73] name[73,80] .[80,81] name[81,84] ([84,85] string[85,90|86,89]="two" )[90,91] ;[91,92] return[92,98] this[99,103] }[103,104] name[104,111] .[111,112] name[112,116] =[116,117] name[117,118] ;[118,119] name[119,120] ([120,121] true[121,125] )[125,126] ;[126,127] name[127,128] ([128,129] false[129,134] )[134,135] end=136
```

## parses: tree

```
Program[0,136] sourceType="module"
  body[0]: FunctionDeclaration[0,104]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,104]
      body[0]: IfStatement[14,54]
        test: UnaryExpression[17,41] prefix operator="!"
          argument: SequenceExpression[19,40]
            expressions[0]: CallExpression[19,38]
              callee: MemberExpression[19,30]
                object: Identifier[19,26] name="console"
                property: Identifier[27,30] name="log"
              arguments: Literal[31,37] value="test" raw="'test'"
            expressions[1]: Identifier[39,40] name="a"
        consequent: ReturnStatement[42,54]
          argument: ThisExpression[49,53]
      body[1]: ExpressionStatement[54,73]
        expression: CallExpression[54,72]
          callee: MemberExpression[54,65]
            object: Identifier[54,61] name="console"
            property: Identifier[62,65] name="log"
          arguments: Literal[66,71] value="one" raw="'one'"
      body[2]: ExpressionStatement[73,92]
        expression: CallExpression[73,91]
          callee: MemberExpression[73,84]
            object: Identifier[73,80] name="console"
            property: Identifier[81,84] name="log"
          arguments: Literal[85,90] value="two" raw="'two'"
      body[3]: ReturnStatement[92,103]
        argument: ThisExpression[99,103]
  body[1]: ExpressionStatement[104,119]
    expression: AssignmentExpression[104,118] operator="="
      left: MemberExpression[104,116]
        object: Identifier[104,111] name="console"
        property: Identifier[112,116] name="keep"
      right: Identifier[117,118] name="f"
  body[2]: ExpressionStatement[119,127]
    expression: CallExpression[119,126]
      callee: Identifier[119,120] name="f"
      arguments: Literal[121,125] value=true raw="true"
  body[3]: ExpressionStatement[127,135]
    expression: CallExpression[127,135]
      callee: Identifier[127,128] name="f"
      arguments: Literal[129,134] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (!(console.log("test"), a)) return this;
  console.log("one");
  console.log("two");
  return this;
}
console.keep = f;
f(true);
f(false);
```

## prints {"mode":"minify"}: code

```
function f(a){if(!(console.log("test"),a))return this;console.log("one");console.log("two");return this}console.keep=f;f(true);f(false);
```

## prints {"compress":true,"mangle":false,"ecma":2020,"mode":"minify"}: code

```
function f(a){return!(console.log(`test`),a)||(console.log(`one`),console.log(`two`)),this}console.keep=f,f(!0),f(!1);
```

## prints {"mode":"copy"}: code

```
function f(a){if(!(console.log('test'),a))return this;console.log('one');console.log('two');return this}console.keep=f;f(true);f(false)

```
