## tokenizes: tokens

```
name[0,1] :[1,2] {[2,3] break[3,8] name[9,10] ;[10,11] var[11,14] name[15,16] =[16,17] num[17,18] }[18,19] name[19,20] =[20,21] num[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: LabeledStatement[0,19]
    label: Identifier[0,1] name="a"
    body: BlockStatement[2,19]
      body[0]: BreakStatement[3,11]
        label: Identifier[9,10] name="a"
      body[1]: VariableDeclaration[11,18] kind="var"
        declarations: VariableDeclarator[15,18]
          id: Identifier[15,16] name="x"
          init: Literal[17,18] value=1 raw="1"
  body[1]: ExpressionStatement[19,22]
    expression: AssignmentExpression[19,22] operator="="
      left: Identifier[19,20] name="x"
      right: Literal[21,22] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
a: {
  break a;
  var x = 1;
}
x = 2;
```

## prints {"mode":"minify"}: code

```
a:{break a;var x=1}x=2;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x;x=2;
```

## prints {"mode":"copy"}: code

```
a:{break a;var x=1}x=2

```
