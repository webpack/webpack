## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] function[8,16] ([17,18] )[18,19] {[20,21] }[21,22] ;[22,23] name[24,25] .[25,26] name[26,27] ;[27,28] name[29,36] .[36,37] name[37,40] ([40,41] string[41,47|42,46]="done" )[47,48] ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="var"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,5] name="a"
      init: FunctionExpression[8,22]
        body: BlockStatement[20,22]
  body[1]: ExpressionStatement[24,28]
    expression: MemberExpression[24,27]
      object: Identifier[24,25] name="a"
      property: Identifier[26,27] name="b"
  body[2]: ExpressionStatement[29,49]
    expression: CallExpression[29,48]
      callee: MemberExpression[29,40]
        object: Identifier[29,36] name="console"
        property: Identifier[37,40] name="log"
      arguments: Literal[41,47] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
var a = function () {};
a.b;
console.log("done");
```

## prints {"mode":"minify"}: code

```
var a=function(){};a.b;console.log("done");
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
console.log(`done`);
```

## prints {"mode":"copy"}: code

```
var a = function () {};
a.b;
console.log("done");

```
