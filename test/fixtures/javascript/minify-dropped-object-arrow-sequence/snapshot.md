## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] function[12,20] ([21,22] )[22,23] {[24,25] var[27,30] name[31,36] =[37,38] {[39,40] name[41,42] :[42,43] num[44,45] }[46,47] ;[47,48] name[50,57] .[57,58] name[58,61] ([61,62] name[62,67] .[67,68] name[68,69] )[69,70] ;[70,71] return[73,79] name[80,85] .[85,86] name[86,87] ;[87,88] }[89,90] ([90,91] )[91,92] )[92,93] ;[93,94] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body: ExpressionStatement[0,94]
    expression: CallExpression[0,93]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,92]
        callee: FunctionExpression[12,90]
          body: BlockStatement[24,90]
            body[0]: VariableDeclaration[27,48] kind="var"
              declarations: VariableDeclarator[31,47]
                id: Identifier[31,36] name="point"
                init: ObjectExpression[39,47]
                  properties: Property[41,45] kind="init"
                    key: Identifier[41,42] name="x"
                    value: Literal[44,45] value=3 raw="3"
            body[1]: ExpressionStatement[50,71]
              expression: CallExpression[50,70]
                callee: MemberExpression[50,61]
                  object: Identifier[50,57] name="console"
                  property: Identifier[58,61] name="log"
                arguments: MemberExpression[62,69]
                  object: Identifier[62,67] name="point"
                  property: Identifier[68,69] name="x"
            body[2]: ReturnStatement[73,88]
              argument: MemberExpression[80,87]
                object: Identifier[80,85] name="point"
                property: Identifier[86,87] name="x"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function () {
    var point = { x: 3 };
    console.log(point.x);
    return point.x;
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(function(){var point={x:3};console.log(point.x);return point.x}());
```

## prints {"mode":"minify","compress":{},"mangle":{},"ecma":2020}: code

```
console.log(function(){return console.log(3),3}());
```

## prints {"mode":"copy"}: code

```
console.log(function () {
	var point = { x: 3 };
	console.log(point.x);
	return point.x;
}());

```
