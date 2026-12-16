## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] )[15,16] {[16,17] if[17,19] ([19,20] !/~[20,21] name[21,25] )[25,26] return[26,32] this[33,37] ;[37,38] name[38,45] .[45,46] name[46,49] ([49,50] string[50,53|51,52]="a" )[53,54] ;[54,55] name[55,62] .[62,63] name[63,66] ([66,67] string[67,70|68,69]="b" )[70,71] ;[71,72] return[72,78] this[79,83] }[83,84] name[84,91] .[91,92] name[92,96] =[96,97] name[97,98] ;[98,99] name[99,100] ([100,101] true[101,105] )[105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: FunctionDeclaration[0,84]
    id: Identifier[9,10] name="f"
    params: Identifier[11,15] name="flag"
    body: BlockStatement[16,84]
      body[0]: IfStatement[17,38]
        test: UnaryExpression[20,25] prefix operator="!"
          argument: Identifier[21,25] name="flag"
        consequent: ReturnStatement[26,38]
          argument: ThisExpression[33,37]
      body[1]: ExpressionStatement[38,55]
        expression: CallExpression[38,54]
          callee: MemberExpression[38,49]
            object: Identifier[38,45] name="console"
            property: Identifier[46,49] name="log"
          arguments: Literal[50,53] value="a" raw="'a'"
      body[2]: ExpressionStatement[55,72]
        expression: CallExpression[55,71]
          callee: MemberExpression[55,66]
            object: Identifier[55,62] name="console"
            property: Identifier[63,66] name="log"
          arguments: Literal[67,70] value="b" raw="'b'"
      body[3]: ReturnStatement[72,83]
        argument: ThisExpression[79,83]
  body[1]: ExpressionStatement[84,99]
    expression: AssignmentExpression[84,98] operator="="
      left: MemberExpression[84,96]
        object: Identifier[84,91] name="console"
        property: Identifier[92,96] name="keep"
      right: Identifier[97,98] name="f"
  body[2]: ExpressionStatement[99,106]
    expression: CallExpression[99,106]
      callee: Identifier[99,100] name="f"
      arguments: Literal[101,105] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function f(flag) {
  if (!flag) return this;
  console.log("a");
  console.log("b");
  return this;
}
console.keep = f;
f(true);
```

## prints {"mode":"minify"}: code

```
function f(flag){if(!flag)return this;console.log("a");console.log("b");return this}console.keep=f;f(true);
```

## prints {"compress":{"defaults":false,"conditionals":false,"if_return":true,"sequences":true},"mangle":false,"ecma":2020,"mode":"minify"}: code

```
function f(flag){if(!flag)return this;return console.log(`a`),console.log(`b`),this}console.keep=f,f(!0);
```

## prints {"mode":"copy"}: code

```
function f(flag){if(!flag)return this;console.log('a');console.log('b');return this}console.keep=f;f(true)

```
