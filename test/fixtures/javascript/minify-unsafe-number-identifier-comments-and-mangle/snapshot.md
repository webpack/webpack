## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,16] )[16,17] {[17,18] return[18,24] comment[25,36|27,34|25,27]/* name[36,42] ([42,43] name[43,48] )[48,49] }[49,50] name[50,57] .[57,58] name[58,62] =[62,63] name[63,64] ;[64,65] name[65,72] .[72,73] name[73,76] ([76,77] name[77,78] ([78,79] string[79,82|80,81]="2" )[82,83] )[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    params: Identifier[11,16] name="value"
    body: BlockStatement[17,50]
      body: ReturnStatement[18,49]
        argument: CallExpression[36,49]
          callee: Identifier[36,42] name="Number"
          arguments: Identifier[43,48] name="value"
  body[1]: ExpressionStatement[50,65]
    expression: AssignmentExpression[50,64] operator="="
      left: MemberExpression[50,62]
        object: Identifier[50,57] name="console"
        property: Identifier[58,62] name="keep"
      right: Identifier[63,64] name="f"
  body[2]: ExpressionStatement[65,84]
    expression: CallExpression[65,84]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: CallExpression[77,83]
        callee: Identifier[77,78] name="f"
        arguments: Literal[79,82] value="2" raw="'2'"
```

## prints {"mode":"beautify"}: code

```
function f(value) {
  return Number(value);
}
console.keep = f;
console.log(f("2"));
```

## prints {"mode":"minify"}: code

```
function f(value){return Number(value)}console.keep=f;console.log(f("2"));
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":true},"mangle":true,"module":false,"ecma":2020,"mode":"minify","format":{"comments":true}}: code

```
function f(e){/*! keep */return Number(e)}console.keep=f;console.log(f(`2`));
```

## prints {"mode":"copy"}: code

```
function f(value){return /*! keep */Number(value)}console.keep=f;console.log(f('2'))

```
