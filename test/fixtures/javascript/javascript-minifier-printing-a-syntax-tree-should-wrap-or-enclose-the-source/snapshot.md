## tokenizes: tokens

```
var[0,3] name[4,12] =[13,14] num[15,16] ;[16,17] name[18,25] .[25,26] name[26,27] =[28,29] name[30,38] +/-[39,40] name[41,42] ([42,43] )[43,44] ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,12] name="longName"
      init: Literal[15,16] value=1 raw="1"
  body[1]: ExpressionStatement[18,45]
    expression: AssignmentExpression[18,44] operator="="
      left: MemberExpression[18,27]
        object: Identifier[18,25] name="exports"
        property: Identifier[26,27] name="a"
      right: BinaryExpression[30,44] operator="+"
        left: Identifier[30,38] name="longName"
        right: CallExpression[41,44]
          callee: Identifier[41,42] name="g"
```

## prints {"mode":"beautify"}: code

```
var longName = 1;
exports.a = longName + g();
```

## prints {"mode":"minify"}: code

```
var longName=1;exports.a=longName+g();
```

## prints {"mode":"minify","compress":{},"mangle":{},"wrap":"lib","source":"a.js"}: code

```
!function(e){e.a=1+g()}(typeof lib>"u"?lib={}:lib);
```

## prints {"mode":"minify","compress":{},"mangle":{},"wrap":"lib"}: code

```
!function(e){e.a=1+g()}(typeof lib>"u"?lib={}:lib);
```
