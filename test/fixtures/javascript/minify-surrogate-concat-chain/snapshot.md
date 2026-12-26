## tokenizes: tokens

```
name[0,1] =[2,3] string[4,12|5,11]="\ud800" .[12,13] name[13,19] ([19,20] name[20,21] )[21,22] .[22,23] name[23,29] ([29,30] name[30,31] ,[31,32] name[33,34] ([34,35] )[35,36] )[36,37] ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: AssignmentExpression[0,37] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[4,37]
        callee: MemberExpression[4,29]
          object: CallExpression[4,22]
            callee: MemberExpression[4,19]
              object: Literal[4,12] value="\ud800" raw="\"\\uD800\""
              property: Identifier[13,19] name="concat"
            arguments: Identifier[20,21] name="a"
          property: Identifier[23,29] name="concat"
        arguments[0]: Identifier[30,31] name="b"
        arguments[1]: CallExpression[33,36]
          callee: Identifier[33,34] name="c"
```

## prints {"mode":"beautify"}: code

```
x = "\ud800".concat(a).concat(b, c());
```

## prints {"mode":"minify"}: code

```
x="\ud800".concat(a).concat(b,c());
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
x=`\ud800`.concat(a).concat(b,c());
```

## prints {"mode":"copy"}: code

```
x = "\uD800".concat(a).concat(b, c());

```
