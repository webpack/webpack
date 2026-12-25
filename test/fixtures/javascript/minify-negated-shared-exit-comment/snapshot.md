## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] )[15,16] {[16,17] if[17,19] ([19,20] comment[20,31|22,29|20,22]/* !/~[31,32] name[32,36] )[36,37] return[37,43] this[44,48] ;[48,49] name[49,56] .[56,57] name[57,60] ([60,61] string[61,64|62,63]="a" )[64,65] ;[65,66] name[66,73] .[73,74] name[74,77] ([77,78] string[78,81|79,80]="b" )[81,82] ;[82,83] return[83,89] this[90,94] }[94,95] name[95,102] .[102,103] name[103,107] =[107,108] name[108,109] ;[109,110] name[110,111] ([111,112] true[112,116] )[116,117] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body[0]: FunctionDeclaration[0,95]
    id: Identifier[9,10] name="f"
    params: Identifier[11,15] name="flag"
    body: BlockStatement[16,95]
      body[0]: IfStatement[17,49]
        test: UnaryExpression[31,36] prefix operator="!"
          argument: Identifier[32,36] name="flag"
        consequent: ReturnStatement[37,49]
          argument: ThisExpression[44,48]
      body[1]: ExpressionStatement[49,66]
        expression: CallExpression[49,65]
          callee: MemberExpression[49,60]
            object: Identifier[49,56] name="console"
            property: Identifier[57,60] name="log"
          arguments: Literal[61,64] value="a" raw="'a'"
      body[2]: ExpressionStatement[66,83]
        expression: CallExpression[66,82]
          callee: MemberExpression[66,77]
            object: Identifier[66,73] name="console"
            property: Identifier[74,77] name="log"
          arguments: Literal[78,81] value="b" raw="'b'"
      body[3]: ReturnStatement[83,94]
        argument: ThisExpression[90,94]
  body[1]: ExpressionStatement[95,110]
    expression: AssignmentExpression[95,109] operator="="
      left: MemberExpression[95,107]
        object: Identifier[95,102] name="console"
        property: Identifier[103,107] name="keep"
      right: Identifier[108,109] name="f"
  body[2]: ExpressionStatement[110,117]
    expression: CallExpression[110,117]
      callee: Identifier[110,111] name="f"
      arguments: Literal[112,116] value=true raw="true"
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

## prints {"compress":true,"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020},"mode":"minify"}: code

```
function f(flag){/*! keep */return!flag?this:(console.log(`a`),console.log(`b`),this)}console.keep=f,f(!0);
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false,"format":{"comments":{"fixture":"everyComment"}}}: code

```
function f(flag){/*! keep */return!flag?this:(console.log("a"),console.log("b"),this)}console.keep=f,f(!0);
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":false,"format":{"comments":{"fixture":"everyComment"}}}: code

```
function f(flag){/*! keep */return!flag?this:(console.log("a"),console.log("b"),this)}console.keep=f,f(!0);
```

## prints {"mode":"copy"}: code

```
function f(flag){if(/*! keep */!flag)return this;console.log('a');console.log('b');return this}console.keep=f;f(true)

```
