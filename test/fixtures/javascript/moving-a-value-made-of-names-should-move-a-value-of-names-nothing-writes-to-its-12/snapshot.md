## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,22] =[22,23] true[23,27] ;[27,28] name[28,34] ([34,35] )[35,36] ;[36,37] return[37,43] name[44,49] .[49,50] name[50,58] ([58,59] )[59,60] }[60,61] function[61,69] name[70,76] ([76,77] )[77,78] {[78,79] }[79,80] name[80,87] .[87,88] name[88,91] ([91,92] name[92,93] ([93,94] )[94,95] )[95,96] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,61]
      body[0]: VariableDeclaration[13,28] kind="var"
        declarations: VariableDeclarator[17,27]
          id: Identifier[17,22] name="value"
          init: Literal[23,27] value=true raw="true"
      body[1]: ExpressionStatement[28,37]
        expression: CallExpression[28,36]
          callee: Identifier[28,34] name="middle"
      body[2]: ReturnStatement[37,60]
        argument: CallExpression[44,60]
          callee: MemberExpression[44,58]
            object: Identifier[44,49] name="value"
            property: Identifier[50,58] name="toString"
  body[1]: FunctionDeclaration[61,80]
    id: Identifier[70,76] name="middle"
    body: BlockStatement[78,80]
  body[2]: ExpressionStatement[80,96]
    expression: CallExpression[80,96]
      callee: MemberExpression[80,91]
        object: Identifier[80,87] name="console"
        property: Identifier[88,91] name="log"
      arguments: CallExpression[92,95]
        callee: Identifier[92,93] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var value = true;
  middle();
  return value.toString();
}
function middle() {}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){var value=true;middle();return value.toString()}function middle(){}console.log(f());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return middle(),"true"}function middle(){}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f(){var value=true;middle();return value.toString()}function middle(){}console.log(f())
```
