## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[16,19] name[20,21] =[22,23] num[24,26] ;[26,27] name[29,36] .[36,37] name[37,40] ([40,41] name[41,42] ++/--[42,44] )[44,45] ;[45,46] name[48,53] ([53,54] name[54,55] )[55,56] ;[56,57] }[58,59] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,59]
      body[0]: VariableDeclaration[16,27] kind="var"
        declarations: VariableDeclarator[20,26]
          id: Identifier[20,21] name="a"
          init: Literal[24,26] value=33 raw="33"
      body[1]: ExpressionStatement[29,46]
        expression: CallExpression[29,45]
          callee: MemberExpression[29,40]
            object: Identifier[29,36] name="console"
            property: Identifier[37,40] name="log"
          arguments: UpdateExpression[41,44] operator="++"
            argument: Identifier[41,42] name="a"
      body[2]: ExpressionStatement[48,57]
        expression: CallExpression[48,56]
          callee: Identifier[48,53] name="alert"
          arguments: Identifier[54,55] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = 33;
  console.log(a++);
  alert(a);
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=33;console.log(a++);alert(a)}
```

## prints {"mode":"minify","compress":{"drop_console":true},"mangle":false}: code

```
function f(){alert(33)}
```

## prints {"mode":"copy"}: code

```
function f() {
	var a = 33;
	console.log(a++);
	alert(a);
}

```
