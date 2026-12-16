## tokenizes: tokens

```
name[0,8] .[8,9] name[9,18] [[18,19] name[19,25] .[25,26] name[26,33] ][33,34] =[35,36] function[37,45] ([46,47] )[47,48] {[49,50] }[50,51] ;[51,52] {[53,54] name[56,61] name[62,64] =[65,66] function[67,75] ([76,77] )[77,78] {[79,80] }[80,81] ;[81,82] name[84,91] .[91,92] name[92,95] ([95,96] name[96,98] .[98,99] name[99,103] )[103,104] ;[104,105] }[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body[0]: ExpressionStatement[0,52]
    expression: AssignmentExpression[0,51] operator="="
      left: MemberExpression[0,34] computed
        object: MemberExpression[0,18]
          object: Identifier[0,8] name="Function"
          property: Identifier[9,18] name="prototype"
        property: MemberExpression[19,33]
          object: Identifier[19,25] name="Symbol"
          property: Identifier[26,33] name="dispose"
      right: FunctionExpression[37,51]
        body: BlockStatement[49,51]
  body[1]: BlockStatement[53,107]
    body[0]: VariableDeclaration[56,82] kind="using"
      declarations: VariableDeclarator[62,81]
        id: Identifier[62,64] name="fn"
        init: FunctionExpression[67,81]
          body: BlockStatement[79,81]
    body[1]: ExpressionStatement[84,105]
      expression: CallExpression[84,104]
        callee: MemberExpression[84,95]
          object: Identifier[84,91] name="console"
          property: Identifier[92,95] name="log"
        arguments: MemberExpression[96,103]
          object: Identifier[96,98] name="fn"
          property: Identifier[99,103] name="name"
```

## prints {"mode":"beautify"}: code

```
Function.prototype[Symbol.dispose] = function () {};
{
  using fn = function () {};
  console.log(fn.name);
}
```

## prints {"mode":"minify"}: code

```
Function.prototype[Symbol.dispose]=function(){};{using fn=function(){};console.log(fn.name)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"keep_fnames":true,"keep_classnames":true}: code

```
Function.prototype[Symbol.dispose]=function(){};{using fn=function(){};console.log(fn.name)}
```

## prints {"mode":"copy"}: code

```
Function.prototype[Symbol.dispose] = function () {};
{
	using fn = function () {};
	console.log(fn.name);
}

```
