## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] {[16,17] }[17,18] ;[18,19] name[20,27] .[27,28] name[28,29] =[30,31] string[32,40|33,39]="./nope" ;[40,41] import[42,48] string[49,54|50,53]="./a" ;[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: Identifier[6,13] name="exports"
      init: ObjectExpression[16,18]
  body[1]: ExpressionStatement[20,41]
    expression: AssignmentExpression[20,40] operator="="
      left: MemberExpression[20,29]
        object: Identifier[20,27] name="exports"
        property: Identifier[28,29] name="a"
      right: Literal[32,40] value="./nope" raw="\"./nope\""
  body[2]: ImportDeclaration[42,55]
    source: Literal[49,54] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const exports = {};
exports.a = "./nope";
import "./a";
```

## prints {"mode":"minify"}: code

```
const exports={};exports.a="./nope";import"./a";
```

## prints {"mode":"copy"}: code

```
const exports = {}; exports.a = "./nope"; import "./a";
```
