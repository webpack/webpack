## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] string[10,23|11,22]="hello world" ;[23,24] name[26,32] .[32,33] name[33,40] .[40,41] name[41,48] =[49,50] name[51,54] ;[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="var"
    declarations: VariableDeclarator[4,23]
      id: Identifier[4,7] name="msg"
      init: Literal[10,23] value="hello world" raw="\"hello world\""
  body[1]: ExpressionStatement[26,55]
    expression: AssignmentExpression[26,54] operator="="
      left: MemberExpression[26,48]
        object: MemberExpression[26,40]
          object: Identifier[26,32] name="module"
          property: Identifier[33,40] name="exports"
        property: Identifier[41,48] name="message"
      right: Identifier[51,54] name="msg"
```

## prints {"mode":"beautify"}: code

```
var msg = "hello world";

module.exports.message = msg;
```

## prints {"mode":"minify"}: code

```
var msg="hello world";module.exports.message=msg;
```

## prints {"mode":"copy"}: code

```
var msg =
"hello world";

module.exports.message = msg;

```
