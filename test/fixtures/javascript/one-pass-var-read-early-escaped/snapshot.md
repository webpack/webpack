## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,19] )[19,20] {[20,21] name[21,28] .[28,29] name[29,32] ([32,33] name[33,34] ([34,35] )[35,36] )[36,37] }[37,38] ([38,39] function[39,47] ([47,48] )[48,49] {[49,50] name[50,58] ([58,59] function[59,67] ([67,68] )[68,69] {[69,70] return[70,76] name[77,78] }[78,79] )[79,80] ;[80,81] var[81,84] name[85,86] =[86,87] num[87,88] ;[88,89] name[89,96] .[96,97] name[97,100] ([100,101] name[101,102] )[102,103] }[103,104] )[104,105] ([105,106] )[106,107] ;[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,17] name="register"
    params: Identifier[18,19] name="f"
    body: BlockStatement[20,38]
      body: ExpressionStatement[21,37]
        expression: CallExpression[21,37]
          callee: MemberExpression[21,32]
            object: Identifier[21,28] name="console"
            property: Identifier[29,32] name="log"
          arguments: CallExpression[33,36]
            callee: Identifier[33,34] name="f"
  body[1]: ExpressionStatement[38,108]
    expression: CallExpression[38,107]
      callee: FunctionExpression[39,104]
        body: BlockStatement[49,104]
          body[0]: ExpressionStatement[50,81]
            expression: CallExpression[50,80]
              callee: Identifier[50,58] name="register"
              arguments: FunctionExpression[59,79]
                body: BlockStatement[69,79]
                  body: ReturnStatement[70,78]
                    argument: Identifier[77,78] name="A"
          body[1]: VariableDeclaration[81,89] kind="var"
            declarations: VariableDeclarator[85,88]
              id: Identifier[85,86] name="A"
              init: Literal[87,88] value=4 raw="4"
          body[2]: ExpressionStatement[89,103]
            expression: CallExpression[89,103]
              callee: MemberExpression[89,100]
                object: Identifier[89,96] name="console"
                property: Identifier[97,100] name="log"
              arguments: Identifier[101,102] name="A"
```

## prints {"mode":"beautify"}: code

```
function register(f) {
  console.log(f());
}
(
  function () {
    register(function () {
      return A;
    });
    var A = 4;
    console.log(A);
  }
)();
```

## prints {"mode":"minify"}: code

```
function register(f){console.log(f())}(function(){register(function(){return A});var A=4;console.log(A)})();
```

## prints {"mode":"copy"}: code

```
function register(f){console.log(f())}(function(){register(function(){return A});var A=4;console.log(A)})();

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(A);var A=4;console.log(A);
```
