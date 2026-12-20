## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,16] =[17,18] ([19,20] function[20,28] ([29,30] )[30,31] {[32,33] {[35,36] return[39,45] ;[45,46] }[48,49] return[51,57] name[58,59] ++/--[59,61] ;[61,62] }[63,64] )[64,65] ([65,66] )[66,67] ;[67,68] name[69,76] .[76,77] name[77,80] ([80,81] name[81,82] ,[82,83] name[84,85] )[85,86] ;[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: VariableDeclaration[11,68] kind="var"
    declarations: VariableDeclarator[15,67]
      id: Identifier[15,16] name="c"
      init: CallExpression[19,67]
        callee: FunctionExpression[20,64]
          body: BlockStatement[32,64]
            body[0]: BlockStatement[35,49]
              body: ReturnStatement[39,46]
            body[1]: ReturnStatement[51,62]
              argument: UpdateExpression[58,61] operator="++"
                argument: Identifier[58,59] name="a"
  body[2]: ExpressionStatement[69,87]
    expression: CallExpression[69,86]
      callee: MemberExpression[69,80]
        object: Identifier[69,76] name="console"
        property: Identifier[77,80] name="log"
      arguments[0]: Identifier[81,82] name="a"
      arguments[1]: Identifier[84,85] name="c"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
var c =
  function () {
    {
      return;
    }
    return a++;
  }();
console.log(a, c);
```

## prints {"mode":"minify"}: code

```
var a=1;var c=function(){{return}return a++}();console.log(a,c);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var a=1,c=void 0;console.log(a,c);
```

## prints {"mode":"copy"}: code

```
var a = 1;
var c = (function () {
	{
		return;
	}
	return a++;
})();
console.log(a, c);

```
