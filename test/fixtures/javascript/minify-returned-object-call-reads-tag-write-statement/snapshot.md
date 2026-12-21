## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,26] ;[26,27] ([29,30] name[30,36] =[37,38] {[39,40] name[43,44] :[44,45] function[46,54] ([55,56] )[56,57] {[58,59] name[63,70] .[70,71] name[71,74] ([74,75] this[75,79] .[79,80] name[80,81] )[81,82] ;[82,83] }[86,87] ,[87,88] name[91,92] :[92,93] num[94,96] }[98,99] )[99,100] .[100,101] name[101,102] `[102,103] template[103,106] `[106,107] ;[107,108] }[109,110] )[110,111] ([111,112] )[112,113] ;[113,114] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body: ExpressionStatement[0,114]
    expression: CallExpression[0,113]
      callee: FunctionExpression[1,110]
        body: BlockStatement[13,110]
          body[0]: VariableDeclaration[16,27] kind="var"
            declarations: VariableDeclarator[20,26]
              id: Identifier[20,26] name="unused"
          body[1]: ExpressionStatement[29,108]
            expression: TaggedTemplateExpression[29,107]
              tag: MemberExpression[29,102]
                object: AssignmentExpression[30,99] operator="="
                  left: Identifier[30,36] name="unused"
                  right: ObjectExpression[39,99]
                    properties[0]: Property[43,87] kind="init"
                      key: Identifier[43,44] name="a"
                      value: FunctionExpression[46,87]
                        body: BlockStatement[58,87]
                          body: ExpressionStatement[63,83]
                            expression: CallExpression[63,82]
                              callee: MemberExpression[63,74]
                                object: Identifier[63,70] name="console"
                                property: Identifier[71,74] name="log"
                              arguments: MemberExpression[75,81]
                                object: ThisExpression[75,79]
                                property: Identifier[80,81] name="x"
                    properties[1]: Property[91,96] kind="init"
                      key: Identifier[91,92] name="x"
                      value: Literal[94,96] value=19 raw="19"
                property: Identifier[101,102] name="a"
              quasi: TemplateLiteral[102,107]
                quasis: TemplateElement[103,106] value={"raw":"tag","cooked":"tag"} tail
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var unused;
    (
      unused = {
        a: function () {
          console.log(this.x);
        },
        x: 19,
      }
    ).a`tag`;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var unused;(unused={a:function(){console.log(this.x)},x:19}).a`tag`})();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
({a:function(){console.log(this.x)},x:19}).a`tag`;
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
({a:function(){console.log(this.x)},x:19}).a`tag`;
```

## prints {"mode":"copy"}: code

```
(function () {
	var unused;
	(unused = {
		a: function () {
			console.log(this.x);
		},
		x: 19
	}).a`tag`;
})();

```
